import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorDetailsSchema, ServiceInformationSchema } from '../components'

export const serviceInformationHandler = new Hono().get(
  '/service_information',
  describeRoute({
    deprecated: false,
    description:
      'Retrieves the available REST API versions.\n\nDocuSign Production system: https://www.docusign.net/restapi/service_information\nDocuSign Demo system: https://demo.docusign.net/restapi/service_information\n\nYou do not need an integration key to view the REST API versions and resources.',
    operationId: 'ServiceInformation_GetServiceInformation',
    responses: {
      '200': {
        content: {
          '*/*': { schema: resolver(Schema.toStandardSchemaV1(ServiceInformationSchema)) },
        },
        description: 'Successful response.',
      },
      '400': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorDetailsSchema)) } },
        description: 'Error encountered.',
      },
    },
    summary: 'Retrieves the available REST API versions.',
    tags: ['Services'],
  }),
  (c) => { throw new Error('Not implemented') },
)
