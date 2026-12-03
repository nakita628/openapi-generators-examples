import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const usersHandler = new Hono().get(
  '/users/me',
  describeRoute({
    description:
      "Returns the user profile of the access token's owner. This could be useful if managing multiple accounts or confirming validity of a token.",
    operationId: 'get-users-me',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  apiKey: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Depricated',
                      jsonSchemaDeprecated: true,
                    }),
                  ),
                  contactInfo: Schema.optionalKey(
                    Schema.Struct({
                      apiKey: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Depricated',
                          jsonSchemaDeprecated: true,
                        }),
                      ),
                      contactInfo: Schema.optionalKey(
                        Schema.suspend(
                          () =>
                            Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
                        ),
                      ),
                      createDate: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      deptLeader: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                      ),
                      id: Schema.Number.check(Schema.isInt()),
                      merchant: Schema.optionalKey(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                      name: Schema.optionalKey(Schema.String),
                      status: Schema.optionalKey(Schema.Boolean),
                      updatedAt: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      updatedBy: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      username: Schema.optionalKey(Schema.String),
                    }).annotate({ description: '' }),
                  ),
                  createDate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  deptLeader: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                  ),
                  id: Schema.Number.check(Schema.isInt()),
                  merchant: Schema.optionalKey(
                    Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
                  ),
                  name: Schema.optionalKey(Schema.String),
                  status: Schema.optionalKey(Schema.Boolean),
                  updatedAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  updatedBy: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  username: Schema.optionalKey(Schema.String),
                }).annotate({ description: '' }),
              ),
            ),
          },
        },
        description: 'User',
      },
    },
    security: [{ fdcAuth: ['oms'] }],
    summary: 'About Me',
    tags: ['Users'],
  }),
  (c) => { throw new Error('Not implemented') },
)
