import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GetPciUrlRequestSchema, GetPciUrlResponseSchema, ServiceErrorSchema } from '../components'

export const getPciQuestionnaireUrlHandler = new Hono().post(
  '/getPciQuestionnaireUrl',
  describeRoute({
    tags: ['PCI Compliance Questionnaire Page'],
    summary: 'Get a link to a PCI compliance questionnaire',
    description:
      'Returns a link to a PCI compliance questionnaire that you can send to your account holder.\n > You should only use this endpoint if you have a [partner platform setup](https://docs.adyen.com/classic-platforms/platforms-for-partners).',
    operationId: 'post-getPciQuestionnaireUrl',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'get-pci-questionnaire-url': {
                $ref: '#/components/examples/post-getPciQuestionnaireUrl-get-pci-questionnaire-url-200',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(GetPciUrlResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(GetPciUrlRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
