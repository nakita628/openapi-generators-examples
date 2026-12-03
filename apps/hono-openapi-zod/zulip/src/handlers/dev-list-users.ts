import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.intersection(
                JsonSuccessBaseSchema,
                z
                  .strictObject({
                    result: z.any().exactOptional(),
                    msg: z.any().exactOptional(),
                    ignored_parameters_unsupported: z.any().exactOptional(),
                    direct_admins: z
                      .array(
                        z.strictObject({
                          email: z
                            .string()
                            .meta({ description: 'The email of the dev admin user.\n' })
                            .exactOptional(),
                          realm_url: z
                            .string()
                            .meta({
                              description: "The URL of the dev admin user's organization.\n",
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description: 'A list of administrators in the development server.\n',
                      })
                      .exactOptional(),
                    direct_users: z
                      .array(
                        z.strictObject({
                          email: z
                            .string()
                            .meta({ description: 'The email of the dev user.\n' })
                            .exactOptional(),
                          realm_url: z
                            .string()
                            .meta({ description: "The URL of the dev user's organization.\n" })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description: 'A list of non-admin users in the development server.\n',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      {
                        msg: '',
                        result: 'success',
                        direct_admins: [
                          { email: 'iago@zulip.com', realm_url: 'http://localhost:9991' },
                        ],
                        direct_users: [
                          { email: 'hamlet@zulip.com', realm_url: 'http://localhost:9991' },
                        ],
                      },
                    ],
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
