import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OrganizationSchema,
  OrganizationUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
} from '../components'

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

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    describeRoute({
      tags: ['organizations'],
      summary: 'Retrieve your organization',
      description: "This endpoint retrieves your own organization's settings.",
      operationId: 'findOrganization',
      responses: {
        '200': {
          description: 'Organization',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations',
    describeRoute({
      tags: ['organizations'],
      summary: 'Update your organization',
      description:
        "This endpoint is used to update your own organization's settings. The same payload is also applied to the default billing entity of your organization.",
      operationId: 'updateOrganization',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(OrganizationUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
