import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const abilitiesHandler = new Hono()
  .get(
    '/abilities',
    describeRoute({
      tags: ['Abilities'],
      operationId: 'listAbilities',
      description:
        'List all of your account\'s abilities, by name.\n\n"Abilities" describes your account\'s capabilities by feature name. For example `"teams"`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#abilities)\n\nScoped OAuth requires: `abilities.read`\n',
      summary: 'List abilities',
      responses: {
        '200': {
          description: 'An array of ability names.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    abilities: Schema.Array(
                      Schema.String.annotate({
                        description: 'A single ability, as a name.',
                        readOnly: true,
                      }),
                    ).annotate({ description: 'The set of abilities your account has.' }),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Example Response',
                  value: {
                    abilities: ['teams', 'read_only_users', 'service_support_hours', 'urgencies'],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/abilities/:id',
    describeRoute({
      tags: ['Abilities'],
      operationId: 'getAbility',
      description:
        'Test whether your account has a given ability.\n\n"Abilities" describes your account\'s capabilities by feature name. For example `"teams"`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#abilities)\n\nScoped OAuth requires: `abilities.read`\n',
      summary: 'Test an ability',
      responses: {
        '204': { description: 'The account has the requested ability.' },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
