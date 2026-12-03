import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { JsonSuccessBaseSchema } from '../components'

export const devListUsersHandler = new Hono().get(
  '/dev_list_users',
  describeRoute({
    operationId: 'dev-list-users',
    summary: 'List users (development only)',
    tags: ['authentication'],
    description:
      'Get a list of all, non-bot users in a [Zulip development\nserver](https://zulip.readthedocs.io/en/latest/development/overview.html).\nThis endpoint is used by mobile developers to fetch users for the\ndevelopment login flow.\n\n!!! warn ""\n\n    **Note:** This endpoint is only available on Zulip development\n    servers; for obvious security reasons it will always return an error\n    in a Zulip production server.\n',
    security: [],
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              type(JsonSuccessBaseSchema).and(
                type({
                  'result?': 'unknown',
                  'msg?': 'unknown',
                  'ignored_parameters_unsupported?': 'unknown',
                  'direct_admins?': type(
                    type({
                      'email?': type('string').describe('The email of the dev admin user.\n'),
                      'realm_url?': type('string').describe(
                        "The URL of the dev admin user's organization.\n",
                      ),
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe('A list of administrators in the development server.\n'),
                  'direct_users?': type(
                    type({
                      'email?': type('string').describe('The email of the dev user.\n'),
                      'realm_url?': type('string').describe(
                        "The URL of the dev user's organization.\n",
                      ),
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe('A list of non-admin users in the development server.\n'),
                  '+': 'reject',
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
