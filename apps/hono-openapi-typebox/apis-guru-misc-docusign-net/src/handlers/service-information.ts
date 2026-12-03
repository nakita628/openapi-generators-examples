import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorDetailsSchema, ServiceInformationSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const serviceInformationHandler = new Hono().get(
  '/service_information',
  describeRoute({
    deprecated: false,
    description:
      'Retrieves the available REST API versions.\n\nDocuSign Production system: https://www.docusign.net/restapi/service_information\nDocuSign Demo system: https://demo.docusign.net/restapi/service_information\n\nYou do not need an integration key to view the REST API versions and resources.',
    operationId: 'ServiceInformation_GetServiceInformation',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ServiceInformationSchema)) } },
        description: 'Successful response.',
      },
      '400': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorDetailsSchema)) } },
        description: 'Error encountered.',
      },
    },
    summary: 'Retrieves the available REST API versions.',
    tags: ['Services'],
  }),
  (c) => { throw new Error('Not implemented') },
)
