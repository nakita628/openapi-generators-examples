import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ResponseErrorSchema, RuntimeTogglableFeaturesSchema } from '../components'

export const experimentalFeaturesHandler = new Hono()
  .get(
    '/experimental-features',
    describeRoute({
      tags: ['Experimental features'],
      summary: 'Get all experimental features',
      description:
        'Get a list of all experimental features that can be activated via the /experimental-features route and whether or not they are currently activated.',
      operationId: 'get_features',
      responses: {
        '200': {
          description: 'Experimental features are returned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RuntimeTogglableFeaturesSchema)),
              example: {
                metrics: true,
                logsRoute: false,
                editDocumentsByFunction: false,
                containsFilter: false,
                network: false,
                getTaskDocumentsRoute: false,
                compositeEmbedders: false,
                chatCompletions: false,
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['experimental_features.get', 'experimental_features.*', '*'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/experimental-features',
    describeRoute({
      tags: ['Experimental features'],
      summary: 'Configure experimental features',
      description: 'Activate or deactivate experimental features.',
      operationId: 'patch_features',
      responses: {
        '200': {
          description: 'Experimental features are returned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RuntimeTogglableFeaturesSchema)),
              example: {
                metrics: true,
                logsRoute: false,
                editDocumentsByFunction: false,
                containsFilter: false,
                network: false,
                getTaskDocumentsRoute: false,
                compositeEmbedders: false,
                chatCompletions: false,
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['experimental_features.update', 'experimental_features.*', '*'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
