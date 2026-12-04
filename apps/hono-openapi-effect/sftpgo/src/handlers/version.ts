import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  VersionInfoSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    tags: ['maintenance'],
    summary: 'Get version details',
    description:
      'Returns version details such as the version number, build date, commit hash and enabled features',
    operationId: 'get_version',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(VersionInfoSchema)) },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '500': InternalServerErrorResponse,
      default: DefaultResponseResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
