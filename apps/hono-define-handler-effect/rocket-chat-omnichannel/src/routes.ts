import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const StartParamsSchema = Schema.String
export const EndParamsSchema = Schema.String
export const DepartmentIdParamsSchema = Schema.String
export const AuthTokenParamsSchema = Schema.String
export const UserIdParamsSchema = Schema.String
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const CountParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const SortParamsSchema = Schema.Unknown

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const PermissionErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
        errorType: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Permission Error': {
          value: {
            success: false,
            error: 'User does not have the permissions required for this action',
            errorType: 'error-forbidden',
          },
        },
      },
    },
  },
}
export const StartendErrorResponse = {
  description: 'Bad Request',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
        errorType: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Example 1': {
          value: {
            success: false,
            error: "must have required property 'start' [error-invalid-params]",
            errorType: 'error-invalid-params',
          },
        },
        'Example 2': {
          value: { success: false, error: 'The "start" query parameter must be a valid date.' },
        },
        'Example 3': {
          value: {
            success: false,
            error: "must have required property 'end' [error-invalid-params]",
            errorType: 'error-invalid-params',
          },
        },
        'Example 4': {
          value: { success: false, error: 'The "end" query parameter must be a valid date.' },
        },
      },
    },
  },
}

export const getApiV1LivechatUsersTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      onlyAvailable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      showIdleAgents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      excludeId: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            statusLivechat: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  address: Schema.optionalKey(Schema.String),
                  verified: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
            livechat: Schema.optionalKey(Schema.String),
            departments: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
    }),
  ),
})

export const postApiV1LivechatUsersTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String.annotate({ description: 'The user name that you want to register.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatUsersTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          statusLivechat: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(Schema.String),
                verified: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          livechat: Schema.optionalKey(
            Schema.Struct({ maxNumberSimultaneousChat: Schema.optionalKey(Schema.String) }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiV1LivechatUsersTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatAgentInfoRidTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String, token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      agent: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(Schema.String),
                verified: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          livechat: Schema.optionalKey(
            Schema.Struct({ maxNumberSimultaneousChat: Schema.optionalKey(Schema.String) }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAgentNextTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      agent: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(Schema.String),
                verified: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatAgentsSaveInfoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentId: Schema.String.annotate({ description: "Enter the agent's ID." }),
      agentData: Schema.Struct({}).annotate({
        description: 'Enter the agent data that you want to update.',
      }),
      agentDepartments: Schema.Array(Schema.String).annotate({
        description:
          "Enter the agent's departments. You can leave it as an empty string if you don't want to add any departments.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatAgentStatusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Enter this parameter if you want to update the livechat status of another agent. If this parameter is not provided, the agent that is calling the endpoint will be updated.',
          jsonSchemaExamples: ['J6Q87AnWP5aNc9xhx'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1OmnichannelContactHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ contactId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contact: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            department: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            visitorEmails: Schema.optionalKey(
              Schema.Array(Schema.Struct({ address: Schema.optionalKey(Schema.String) })),
            ),
            phone: Schema.optionalKey(
              Schema.Array(Schema.Struct({ phoneNumber: Schema.optionalKey(Schema.String) })),
            ),
            livechatData: Schema.optionalKey(Schema.Struct({})),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1OmnichannelContactHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({
        description:
          'The contact token. Enter a random unique string as the value. Use this same token to update the contact.',
      }),
      name: Schema.String.annotate({ description: 'The contact name.' }),
      email: Schema.optionalKey(Schema.String.annotate({ description: 'The contact email.' })),
      phone: Schema.optionalKey(
        Schema.String.annotate({ description: 'The contact phone number.' }),
      ),
      contactManager: Schema.optionalKey(
        Schema.Struct({ username: Schema.optionalKey(Schema.String) }).annotate({
          description: "The contact manager's user name.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contact: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1OmnichannelContactSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      phone: Schema.optionalKey(Schema.String),
      custom: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contact: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          department: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          visitorEmails: Schema.optionalKey(
            Schema.Array(Schema.Struct({ address: Schema.optionalKey(Schema.String) })),
          ),
          lastChat: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
            }),
          ),
          livechatData: Schema.optionalKey(
            Schema.Struct({ hobby: Schema.optionalKey(Schema.String) }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1OmnichannelContactsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: "The contact's name." }),
      phones: Schema.Array(Schema.String).annotate({
        description: "An array of the contact's phone number(s).",
      }),
      emails: Schema.Array(Schema.String).annotate({
        description: "An array of the contact's email address(es).",
      }),
      customFields: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The custom fields.' }),
      ),
      contactManager: Schema.optionalKey(
        Schema.String.annotate({ description: "The contact manager's ID." }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contactId: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1OmnichannelContactsUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contact: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          emails: Schema.optionalKey(
            Schema.Array(Schema.Struct({ address: Schema.optionalKey(Schema.String) })),
          ),
          phones: Schema.optionalKey(
            Schema.Array(Schema.Struct({ phoneNumber: Schema.optionalKey(Schema.String) })),
          ),
          channels: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                visitor: Schema.optionalKey(
                  Schema.Struct({
                    visitorId: Schema.optionalKey(Schema.String),
                    source: Schema.optionalKey(
                      Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
                blocked: Schema.optionalKey(Schema.Boolean),
                verified: Schema.optionalKey(Schema.Boolean),
                details: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    destination: Schema.optionalKey(Schema.String),
                  }),
                ),
                lastChat: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    ts: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ),
          ),
          customFields: Schema.optionalKey(Schema.Struct({})),
          unknown: Schema.optionalKey(Schema.Boolean),
          preRegistration: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          conflictingFields: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          lastChat: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
            }),
          ),
          contactManager: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1OmnichannelContactsConflictsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      contactId: Schema.String.annotate({ description: "The contact's ID." }),
      name: Schema.optionalKey(Schema.String.annotate({ description: "The contact's name." })),
      customFields: Schema.optionalKey(
        Schema.Struct({
          field1: Schema.optionalKey(Schema.String),
          field2: Schema.optionalKey(Schema.String),
        }).annotate({ description: 'You can enter custom fields if you have created any.' }),
      ),
      contactManager: Schema.optionalKey(
        Schema.String.annotate({ description: "The contact's assigned agent or manager." }),
      ),
      wipeConflicts: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'To overwrite the old data with the new details, enter `true`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          channels: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                visitor: Schema.optionalKey(
                  Schema.Struct({
                    visitorId: Schema.optionalKey(Schema.String),
                    source: Schema.optionalKey(
                      Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
                blocked: Schema.optionalKey(Schema.Boolean),
                verified: Schema.optionalKey(Schema.Boolean),
                details: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    destination: Schema.optionalKey(Schema.String),
                  }),
                ),
                lastChat: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    ts: Schema.optionalKey(Schema.String),
                  }),
                ),
                field: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
                verifiedAt: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          customFields: Schema.optionalKey(
            Schema.Struct({
              field1: Schema.optionalKey(Schema.String),
              field2: Schema.optionalKey(Schema.String),
            }),
          ),
          unknown: Schema.optionalKey(Schema.Boolean),
          preRegistration: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lastChat: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
            }),
          ),
          activity: Schema.optionalKey(Schema.Array(Schema.String)),
          emails: Schema.optionalKey(
            Schema.Array(Schema.Struct({ address: Schema.optionalKey(Schema.String) })),
          ),
          phones: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          conflictingFields: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1OmnichannelContactsGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      contactId: Schema.String.annotate({ jsonSchemaExamples: ['673c76df47a6c9b89dd263d8'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contact: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          channels: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                visitor: Schema.optionalKey(
                  Schema.Struct({
                    visitorId: Schema.optionalKey(Schema.String),
                    source: Schema.optionalKey(
                      Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
                blocked: Schema.optionalKey(Schema.Boolean),
                verified: Schema.optionalKey(Schema.Boolean),
                details: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    destination: Schema.optionalKey(Schema.String),
                  }),
                ),
                lastChat: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    ts: Schema.optionalKey(Schema.String),
                  }),
                ),
                field: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
                verifiedAt: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          customFields: Schema.optionalKey(
            Schema.Struct({
              'social-number': Schema.optionalKey(Schema.String),
              address: Schema.optionalKey(Schema.String),
              'zip-code': Schema.optionalKey(Schema.String),
            }),
          ),
          unknown: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lastChat: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
            }),
          ),
          conflictingFields: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          emails: Schema.optionalKey(
            Schema.Array(Schema.Struct({ address: Schema.optionalKey(Schema.String) })),
          ),
          contactManager: Schema.optionalKey(Schema.String),
          phones: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1OmnichannelContactsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      searchText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['John'] })),
      unknown: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contacts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            createdAt: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            emails: Schema.optionalKey(
              Schema.Array(Schema.Struct({ address: Schema.optionalKey(Schema.String) })),
            ),
            phones: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            channels: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String),
                  visitor: Schema.optionalKey(
                    Schema.Struct({
                      visitorId: Schema.optionalKey(Schema.String),
                      source: Schema.optionalKey(
                        Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                      ),
                    }),
                  ),
                  blocked: Schema.optionalKey(Schema.Boolean),
                  verified: Schema.optionalKey(Schema.Boolean),
                  details: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      destination: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  lastChat: Schema.optionalKey(
                    Schema.Struct({
                      _id: Schema.optionalKey(Schema.String),
                      ts: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
            ),
            customFields: Schema.optionalKey(
              Schema.Struct({ 'social-number': Schema.optionalKey(Schema.String) }),
            ),
            unknown: Schema.optionalKey(Schema.Boolean),
            _updatedAt: Schema.optionalKey(Schema.String),
            conflictingFields: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            lastChat: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
              }),
            ),
            contactManager: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1OmnichannelContactsChannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      contactId: Schema.String.annotate({ jsonSchemaExamples: ['673653b997f0fbcd657f0ebf'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channels: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            visitor: Schema.optionalKey(
              Schema.Struct({
                visitorId: Schema.optionalKey(Schema.String),
                source: Schema.optionalKey(
                  Schema.Struct({ type: Schema.optionalKey(Schema.String) }),
                ),
              }),
            ),
            blocked: Schema.optionalKey(Schema.Boolean),
            verified: Schema.optionalKey(Schema.Boolean),
            details: Schema.optionalKey(
              Schema.Struct({
                type: Schema.optionalKey(Schema.String),
                destination: Schema.optionalKey(Schema.String),
              }),
            ),
            lastChat: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
              }),
            ),
            field: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.String),
            verifiedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1OmnichannelContactsHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      contactId: Schema.String.annotate({ jsonSchemaExamples: ['673653b997f0fbcd657f0ebf'] }),
      source: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['widget'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1OmnichannelContactsCheckExistenceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      contactId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['673c76df47a6c9b89dd263d8'] }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['example@mail.com'] }),
      ),
      phone: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01234567843'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      exists: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1OmnichannelContactsBlockHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      visitor: Schema.Struct({
        visitorId: Schema.String.annotate({
          description:
            "Enter the visitor ID of the contact that you want to block. To get the visitor ID, you can use the <a href='https://developer.rocket.chat/apidocs/search-omnichannel-contacts' target='_blank'>Search Omnichannel Contacts</a> endpoint.",
          jsonSchemaExamples: ['68f0d2c201e202fefed83672'],
        }),
        source: Schema.Struct({
          type: Schema.String.annotate({
            description: 'Enter the type of channel from which you want to block the contact.',
            jsonSchemaExamples: ['widget'],
          }),
        }).annotate({
          description:
            "The source object contains the channels from which you want to block the contact. To get the room types, you can use the <a href='https://developer.rocket.chat/apidocs/view-omnichannel-room-sources' target='_blank'>View Omnichannel Room Sources</a> endpoint.",
        }),
      }).annotate({
        description:
          'The visitor object contains the details of the contact that you want to block.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1OmnichannelContactsUnblockHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      visitor: Schema.Struct({
        visitorId: Schema.String.annotate({
          description: 'Enter the visitor ID of the contact that you want to unblock.',
          jsonSchemaExamples: ['68f0d2c201e202fefed83672'],
        }),
        source: Schema.Struct({
          type: Schema.String.annotate({
            description: 'Enter the type of channel from which you want to unblock the contact.',
            jsonSchemaExamples: ['widget'],
          }),
        }).annotate({
          description:
            'The source object contains the channels from which you want to unblock the contact.',
        }),
      }).annotate({
        description:
          'The visitor object contains the details of the contact that you want to unblock.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatAnalyticsAgentOverviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      from: Schema.String,
      to: Schema.String,
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      head: Schema.optionalKey(
        Schema.Array(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
      ),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsOverviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      from: Schema.String,
      to: Schema.String,
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        title: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
        ),
      }),
    ),
  ),
})

export const getApiV1LivechatConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      department: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          settings: Schema.optionalKey(
            Schema.Struct({
              registrationForm: Schema.optionalKey(Schema.Boolean),
              allowSwitchingDepartments: Schema.optionalKey(Schema.Boolean),
              nameFieldRegistrationForm: Schema.optionalKey(Schema.Boolean),
              emailFieldRegistrationForm: Schema.optionalKey(Schema.Boolean),
              displayOfflineForm: Schema.optionalKey(Schema.Boolean),
              videoCall: Schema.optionalKey(Schema.Boolean),
              fileUpload: Schema.optionalKey(Schema.Boolean),
              language: Schema.optionalKey(Schema.String),
              transcript: Schema.optionalKey(Schema.Boolean),
              historyMonitorType: Schema.optionalKey(Schema.String),
              forceAcceptDataProcessingConsent: Schema.optionalKey(Schema.Boolean),
              showConnecting: Schema.optionalKey(Schema.Boolean),
              agentHiddenInfo: Schema.optionalKey(Schema.Boolean),
              clearLocalStorageWhenChatEnded: Schema.optionalKey(Schema.Boolean),
              limitTextLength: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          theme: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(Schema.String),
              color: Schema.optionalKey(Schema.String),
              offlineTitle: Schema.optionalKey(Schema.String),
              offlineColor: Schema.optionalKey(Schema.String),
              actionLinks: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    icon: Schema.optionalKey(Schema.String),
                    i18nLabel: Schema.optionalKey(Schema.String),
                    method_id: Schema.optionalKey(Schema.String),
                    params: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Struct({
              offlineMessage: Schema.optionalKey(Schema.String),
              offlineSuccessMessage: Schema.optionalKey(Schema.String),
              offlineUnavailableMessage: Schema.optionalKey(Schema.String),
              conversationFinishedMessage: Schema.optionalKey(Schema.String),
              transcriptMessage: Schema.optionalKey(Schema.String),
            }),
          ),
          survey: Schema.optionalKey(
            Schema.Struct({
              items: Schema.optionalKey(Schema.Array(Schema.String)),
              values: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          departments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                showOnRegistration: Schema.optionalKey(Schema.Boolean),
                showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
                departmentsAllowedToForward: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ),
          ),
          online: Schema.optionalKey(Schema.Boolean),
          guest: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              token: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          room: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              servedBy: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                }),
              ),
              open: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          agent: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              emails: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    address: Schema.optionalKey(Schema.String),
                    verified: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              name: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatRoomsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      agents: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      departmentId: Schema.optionalKey(Schema.String),
      open: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      createdAt: Schema.optionalKey(Schema.String),
      closedAt: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
      customFields: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
      onhold: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      queued: Schema.optionalKey(Schema.String),
      units: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rooms: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            lm: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            v: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                token: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
              }),
            ),
            servedBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
              }),
            ),
            cl: Schema.optionalKey(Schema.Boolean),
            open: Schema.optionalKey(Schema.Boolean),
            waitingResponse: Schema.optionalKey(Schema.Boolean),
            departmentId: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            lastMessage: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                rid: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                token: Schema.optionalKey(Schema.String),
                alias: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                _updatedAt: Schema.optionalKey(Schema.String),
                mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                newRoom: Schema.optionalKey(Schema.Boolean),
                showConnecting: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            metrics: Schema.optionalKey(
              Schema.Struct({
                v: Schema.optionalKey(Schema.Struct({ lq: Schema.optionalKey(Schema.String) })),
              }),
            ),
            livechatData: Schema.optionalKey(
              Schema.Struct({ docId: Schema.optionalKey(Schema.String) }),
            ),
            tags: Schema.optionalKey(Schema.Array(Schema.String)),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatRoomHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      rid: Schema.optionalKey(Schema.String),
      agentId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      room: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          v: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              token: Schema.optionalKey(Schema.String),
              status: Schema.optionalKey(Schema.String),
              lastMessageTs: Schema.optionalKey(Schema.String),
            }),
          ),
          departmentId: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          open: Schema.optionalKey(Schema.Boolean),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ts: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          lm: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(
            Schema.Struct({ salesforceCrmContactId: Schema.optionalKey(Schema.String) }),
          ),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cl: Schema.optionalKey(Schema.Boolean),
          departmentAncestors: Schema.optionalKey(Schema.Array(Schema.String)),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              token: Schema.optionalKey(Schema.String),
              alias: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              md: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              newRoom: Schema.optionalKey(Schema.Boolean),
              showConnecting: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          metrics: Schema.optionalKey(
            Schema.Struct({
              reaction: Schema.optionalKey(
                Schema.Struct({
                  fd: Schema.optionalKey(Schema.String),
                  ft: Schema.optionalKey(Schema.Number),
                  tt: Schema.optionalKey(Schema.Number),
                }),
              ),
              response: Schema.optionalKey(
                Schema.Struct({
                  avg: Schema.optionalKey(Schema.Number),
                  fd: Schema.optionalKey(Schema.String),
                  ft: Schema.optionalKey(Schema.Number),
                  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  tt: Schema.optionalKey(Schema.Number),
                }),
              ),
              v: Schema.optionalKey(Schema.Struct({ lq: Schema.optionalKey(Schema.String) })),
              servedBy: Schema.optionalKey(
                Schema.Struct({ lr: Schema.optionalKey(Schema.String) }),
              ),
            }),
          ),
          servedBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
            }),
          ),
          waitingResponse: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      newRoom: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatRoomCloseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({
        description: 'The room ID.',
        jsonSchemaExamples: ['XFzMqgn33DcsQkpJp'],
      }),
      token: Schema.String.annotate({
        description: 'The visitor token.',
        jsonSchemaExamples: ['iNKE8a6k6cjbqWhWd'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      comment: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatRoomCloseByUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({
        description: 'Enter the room ID.',
        jsonSchemaExamples: ['8ceKgWvo5qT5TrCRN'],
      }),
      comment: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Add a description for closing the room. It is required when the [`Request comment when closing conversation`](https://docs.rocket.chat/docs/omnichannel-admins-guide) setting is enabled.',
        }),
      ),
      forceClose: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Use this parameter to forcefully close a room. Before using this parameter, make sure to enable the [`Force Close Conversation API`](https://docs.rocket.chat/v1/docs/omnichannel-admins-guide#api) setting in **Manage > Workspace > Settings > Omnichannel > API**. Exercise caution when using this parameter and reserve it for situations involving misconfigured rooms.',
        }),
      ),
      tags: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Add [tags](https://docs.rocket.chat/docs/tags).',
        }),
      ),
      generateTranscriptPdf: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enter whether you want to generate a conversation transcript PDF.',
        }),
      ),
      transcriptEmail: Schema.optionalKey(
        Schema.Struct({
          sendToVisitor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enter whether you want to send the transcript to the visitor.',
            }),
          ),
          requestData: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Enter the visitor's email ID to whom you want to send the transcript.",
                }),
              ),
              subject: Schema.optionalKey(
                Schema.String.annotate({ description: 'Enter a subject for the email.' }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatRoomJoinHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatRoomSaveInfoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      guestData: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.String.annotate({ description: 'The guest ID.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name  of the guest.' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email of the guest.' }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The contact of the guest. ' }),
          ),
          livechatData: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Custom fields information.' }),
          ),
        }),
      ),
      roomData: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.String.annotate({ description: 'The room ID.' }),
          topic: Schema.optionalKey(
            Schema.String.annotate({ description: 'The topic of the room.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An array of tags to be associated with the room.',
            }),
          ),
          priorityId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The priority ID of the room.' }),
          ),
          slaId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The SLA priority ID of the room.' }),
          ),
          livechatData: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Custom fields information.' }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatRoomForwardHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The room ID.' }),
      userId: Schema.optionalKey(Schema.String.annotate({ description: 'The new agent ID.' })),
      departmentId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The new department ID.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatTransferHistoryRidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      history: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      data: Schema.optionalKey(
        Schema.Struct({
          history: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                transferredBy: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }),
                ),
                ts: Schema.optionalKey(Schema.String),
                scope: Schema.optionalKey(Schema.String),
                previousDepartment: Schema.optionalKey(Schema.String),
                nextDepartment: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatRoomSurveyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({ description: 'The room ID.' }),
      token: Schema.String.annotate({ description: 'The visitor token.' }),
      data: Schema.Array(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
        }),
      ).annotate({
        description: 'An array of object with `name` and `value` to provide feedback.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(
        Schema.Struct({ additionalFeedback: Schema.optionalKey(Schema.String) }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatRoomOnHoldHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'Active Omnichannel room ID.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatUploadRidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-visitor-token': Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.String.annotate({ description: 'The file to be uploaded.' }),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'The file description.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      rid: Schema.optionalKey(Schema.String),
      msg: Schema.optionalKey(Schema.String),
      token: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
      attachments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            ts: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
            title_link: Schema.optionalKey(Schema.String),
            title_link_download: Schema.optionalKey(Schema.Boolean),
            image_dimensions: Schema.optionalKey(
              Schema.Struct({
                width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
            image_preview: Schema.optionalKey(Schema.String),
            image_url: Schema.optionalKey(Schema.String),
            image_type: Schema.optionalKey(Schema.String),
            image_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            descriptionMd: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
      alias: Schema.optionalKey(Schema.String),
      ts: Schema.optionalKey(Schema.String),
      u: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
      _updatedAt: Schema.optionalKey(Schema.String),
      urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      newRoom: Schema.optionalKey(Schema.Boolean),
      showConnecting: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatRoomRidPriorityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      priorityId: Schema.String.annotate({ description: 'The ID of the priority to set.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const deleteApiV1LivechatRoomRidPriorityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatRoomsRemoveAllClosedRoomsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      removedRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatRoomsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: 'Enter the ID of the closed livechat room that you want to delete.',
        jsonSchemaExamples: ['nXHYnNu38qKRRtZDi'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatRoomResumeOnHoldHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: 'Enter the Omnichannel room ID that you want to resume.',
        jsonSchemaExamples: ['dCBiZX3XPWyPsa6pt'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatRoomsFiltersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      filters: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            type: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            alias: Schema.optionalKey(Schema.String),
            sidebarIcon: Schema.optionalKey(Schema.String),
            defaultIcon: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatVisitorDepartmentTransferHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({
        description: 'Enter the visitor token.',
        jsonSchemaExamples: ['2c9035b72dec31be7e9ccbb3cbd9952394ea41c1517b76c528d403c00a3fccf9'],
      }),
      rid: Schema.String.annotate({
        description: 'Enter the room ID.',
        jsonSchemaExamples: ['dCBiZX3XPWyPsa6pt'],
      }),
      department: Schema.String.annotate({
        description: 'Enter the department ID to which you want to transfer the chat.',
        jsonSchemaExamples: ['68304887113ac52640bc1ca6'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatDepartmentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      showArchived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onlyMyDepartments: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      excludeDepartmentId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            enabled: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            showOnRegistration: Schema.optionalKey(Schema.Boolean),
            showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
            requestTagBeforeClosingChat: Schema.optionalKey(Schema.Boolean),
            email: Schema.optionalKey(Schema.String),
            chatClosingTags: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            offlineMessageChannelName: Schema.optionalKey(Schema.String),
            abandonedRoomsCloseCustomMessage: Schema.optionalKey(Schema.String),
            waitingQueueMessage: Schema.optionalKey(Schema.String),
            departmentsAllowedToForward: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            fallbackForwardDepartment: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.String),
            businessHourId: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatDepartmentHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      department: Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            'Whether you want to enable the department. The value can be boolean true or false.',
        }),
        showOnRegistration: Schema.Boolean.annotate({
          description:
            'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget. The value can be boolean true or false.',
        }),
        name: Schema.String.annotate({
          description: 'The name of the department you are creating.',
        }),
        email: Schema.String.annotate({
          description: 'The email ID associated with the department.',
        }),
        showOnOfflineForm: Schema.Boolean.annotate({
          description:
            'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'A description of your department.' }),
        ),
      }).annotate({ description: 'The object which takes the department details.' }),
      agents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            agentId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The agent ID that you want to assign to the department.',
              }),
            ),
            order: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Determines agent priority when multiple agents have the same chat count. Agents with lower order values are assigned chats before others.',
              }),
            ),
          }),
        ).annotate({
          description: 'The object with the agent details that you want to add to the department.',
        }),
      ),
      departmentUnit: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the unit to assign the department.' }),
          ),
        }).annotate({
          description:
            'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      department: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          showOnRegistration: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          _id: Schema.optionalKey(Schema.String),
        }),
      ),
      agents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            agentId: Schema.optionalKey(Schema.String),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatDepartmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeAgents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      department: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          showOnRegistration: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      agents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            agentId: Schema.optionalKey(Schema.String),
            departmentId: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const putApiV1LivechatDepartmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      department: Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            'Whether you want to enable the department. The value can be boolean true or false.',
        }),
        showOnRegistration: Schema.Boolean.annotate({
          description:
            'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.\nThe value can be boolean true or false.',
        }),
        name: Schema.String.annotate({
          description: 'The name of the department you are creating.',
        }),
        email: Schema.String.annotate({
          description: 'The email ID associated with the department.',
        }),
        showOnOfflineForm: Schema.Boolean.annotate({
          description:
            'If you want your department to be displayed during off-business hours. The value can be boolean true or false.',
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'A description of your department.' }),
        ),
      }).annotate({ description: 'The object which takes the department details.' }),
      agents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            agentId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The agent ID that you want to assign to the department.',
              }),
            ),
            count: Schema.optionalKey(Schema.String),
            order: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      departmentUnit: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the unit to assign the department.' }),
          ),
        }).annotate({
          description:
            'Assign the department to a [unit](https://docs.rocket.chat/docs/units).\n\n**Guidelines for assigning departments to a unit**\n- Permission required: `manage-livechat-departments`\n- If the user making the request is a [monitor](https://docs.rocket.chat/docs/monitors), they must be a supervisor of the specified unit.\n- If the user is not a monitor (such as an admin or [manager](https://docs.rocket.chat/docs/managers)), any unit can be associated to the department.\n- Providing an empty object `({})`, undefined `({ _id: undefined})`, or null `({ _id: null})` for this parameter removes the department from the associated unit.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      department: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          showOnRegistration: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      agents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            agentId: Schema.optionalKey(Schema.String),
            departmentId: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiV1LivechatDepartmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatDepartmentAutocompleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      selector: Schema.String,
      onlyMyDepartments: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      showArchived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatDepartmentIdAgentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      agents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            agentId: Schema.optionalKey(Schema.String),
            departmentId: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            departmentEnabled: Schema.optionalKey(Schema.Boolean),
            order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatDepartmentIdAgentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      upsert: Schema.Array(
        Schema.Struct({
          agentId: Schema.String.annotate({ description: 'The agent ID.' }),
          username: Schema.String.annotate({ description: 'The user name of the agent.' }),
        }),
      ).annotate({ description: 'The object that contains the agent details.' }),
      remove: Schema.Array(Schema.Struct({})).annotate({
        description: 'The object containing the details of the agent that you want to remove.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatDepartmentListByIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            enabled: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            showOnRegistration: Schema.optionalKey(Schema.Boolean),
            showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
            requestTagBeforeClosingChat: Schema.optionalKey(Schema.Boolean),
            email: Schema.optionalKey(Schema.String),
            chatClosingTags: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            offlineMessageChannelName: Schema.optionalKey(Schema.String),
            abandonedRoomsCloseCustomMessage: Schema.optionalKey(Schema.String),
            waitingQueueMessage: Schema.optionalKey(Schema.String),
            departmentsAllowedToForward: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            ancestors: Schema.optionalKey(Schema.Array(Schema.String)),
            maxNumberSimultaneousChat: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            visitorInactivityTimeoutInSeconds: Schema.optionalKey(Schema.String),
            parentId: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsAmountOfChatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      start: Schema.String,
      end: Schema.String,
      answered: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      departmentId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['64181a0728384134ed600dcc'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            rooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsAverageServiceTimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            averageServiceTimeInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsAverageChatDurationTimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            averageChatDurationTimeInSeconds: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsTotalServiceTimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            chats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            serviceTimeDuration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsAverageWaitingTimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            averageWaitingTimeInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsTotalTransferredChatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            numberOfTransferredRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsTotalAbandonedChatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            abandonedRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDepartmentsPercentageAbandonedChatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            percentageOfAbandonedChats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatDepartmentsArchivedHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            enabled: Schema.optionalKey(Schema.Boolean),
            showOnRegistration: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            email: Schema.optionalKey(Schema.String),
            showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
            type: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            abandonedRoomsCloseCustomMessage: Schema.optionalKey(Schema.String),
            allowReceiveForwardOffline: Schema.optionalKey(Schema.Boolean),
            chatClosingTags: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            departmentsAllowedToForward: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            description: Schema.optionalKey(Schema.String),
            fallbackForwardDepartment: Schema.optionalKey(Schema.String),
            offlineMessageChannelName: Schema.optionalKey(Schema.String),
            requestTagBeforeClosingChat: Schema.optionalKey(Schema.Boolean),
            waitingQueueMessage: Schema.optionalKey(Schema.String),
            numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            ancestors: Schema.optionalKey(Schema.Array(Schema.String)),
            parentId: Schema.optionalKey(Schema.String),
            archived: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatDepartmentIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.String.annotate({ jsonSchemaExamples: ['693fc4b0ddfe6ceaf280f7f6'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatDepartmentIdUnarchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.String.annotate({ jsonSchemaExamples: ['693fc4b0ddfe6ceaf280f7f6'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatDepartmentIsDepartmentCreationAvailableHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      isDepartmentCreationAvailable: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatCustomFieldsSaveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      customFieldId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If you want to update an existing custom field, enter the `field` value.',
          jsonSchemaExamples: ['address'],
        }),
      ),
      customFieldData: Schema.Struct({
        field: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Enter a value for the field.',
            jsonSchemaExamples: ['address'],
          }),
        ),
        label: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Enter a label for the field.',
            jsonSchemaExamples: ['address-line'],
          }),
        ),
        visibility: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The only options are `hidden` or `visible`. When visible, the custom field is displayed in the contact or room info for agents.',
          }),
        ),
        scope: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Set the scope of the custom field. The options are: `visitor` and `room`.\r\nRefer to the user guide for details.',
            jsonSchemaExamples: ['visitor'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Set the input type of this field. The options are: `input` and `select`.',
            jsonSchemaExamples: ['input'],
          }),
        ),
        searchable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
          }),
        ),
        regexp: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
            jsonSchemaExamples: ['[a-z]'],
          }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Set whether or not this field should be mandatory.',
          }),
        ),
        defaultValue: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Enter a default value for the field.',
            jsonSchemaExamples: ['default'],
          }),
        ),
        options: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If the field `type` is `select`, enter the options that users can select. The values must be comma-separated.',
            jsonSchemaExamples: ['optionA, optionB'],
          }),
        ),
        public: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If enabled, the custom field will be displayed in external applications, such as Livechat.',
          }),
        ),
      }).annotate({ description: 'In this object, provide the custom field data.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      customField: Schema.optionalKey(
        Schema.Struct({
          label: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          visibility: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          searchable: Schema.optionalKey(Schema.Boolean),
          regexp: Schema.optionalKey(Schema.String),
          required: Schema.optionalKey(Schema.Boolean),
          defaultValue: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(Schema.String),
          public: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatCustomFieldHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({ description: 'The visitor token.' }),
      key: Schema.String.annotate({ description: 'The custom field.' }),
      value: Schema.String.annotate({
        description: 'The value you want to set for the custom field.',
      }),
      overwrite: Schema.Boolean.annotate({
        description: 'Overwrite the value of the custom field.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      field: Schema.optionalKey(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
          overwrite: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatCustomFieldsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({ description: 'The visitor token.' }),
      customFields: Schema.Array(
        Schema.Struct({
          key: Schema.String.annotate({ description: 'The custom field.' }),
          value: Schema.String.annotate({
            description: 'The value you want to set for the custom field.',
          }),
          overwrite: Schema.Boolean.annotate({
            description: 'Overwrite the value of the custom field.',
          }),
        }),
      ).annotate({
        description: 'The object in which you must enter the custom field information.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Key: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.String),
            overwrite: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatCustomFieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      customFields: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            label: Schema.optionalKey(Schema.String),
            scope: Schema.optionalKey(Schema.String),
            visibility: Schema.optionalKey(Schema.String),
            regexp: Schema.optionalKey(Schema.String),
            searchable: Schema.optionalKey(Schema.Boolean),
            type: Schema.optionalKey(Schema.String),
            required: Schema.optionalKey(Schema.Boolean),
            defaultValue: Schema.optionalKey(Schema.String),
            options: Schema.optionalKey(Schema.String),
            public: Schema.optionalKey(Schema.Boolean),
            _updatedAt: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatCustomFieldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      customField: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          visibility: Schema.optionalKey(Schema.String),
          regexp: Schema.optionalKey(Schema.String),
          searchable: Schema.optionalKey(Schema.Boolean),
          type: Schema.optionalKey(Schema.String),
          required: Schema.optionalKey(Schema.Boolean),
          defaultValue: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(Schema.String),
          public: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatCustomFieldsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      customFieldId: Schema.String.annotate({
        description: 'Enter the custom field name that you want to delete.',
        jsonSchemaExamples: ['class'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatPageVisitedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({ description: 'Enter the visitor token.' }),
      rid: Schema.optionalKey(Schema.String.annotate({ description: 'Enter the room ID.' })),
      pageInfo: Schema.Struct({
        change: Schema.String,
        title: Schema.String,
        location: Schema.Struct({ href: Schema.String }),
      }).annotate({ description: 'Enter the page information' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.Struct({
          msg: Schema.optionalKey(Schema.String),
          navigation: Schema.optionalKey(
            Schema.Struct({
              page: Schema.optionalKey(
                Schema.Struct({
                  change: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                  location: Schema.optionalKey(
                    Schema.Struct({ href: Schema.optionalKey(Schema.String) }),
                  ),
                }),
              ),
              token: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatTranscriptHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({ description: 'The room ID.' }),
      token: Schema.String.annotate({ description: 'The visitor token.' }),
      email: Schema.String.annotate({
        description: "The visitor's email ID where the transcript should be sent.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatTranscriptRidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({
        description: 'The email address where the transcript should be sent.',
      }),
      subject: Schema.String.annotate({ description: 'The subject of the email.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const deleteApiV1LivechatTranscriptRidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1OmnichannelRidRequestTranscriptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatAgentsAgentIdDepartmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ agentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            agentId: Schema.optionalKey(Schema.String),
            departmentId: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            departmentEnabled: Schema.optionalKey(Schema.Boolean),
            order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsAgentsAverageServiceTimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      agents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            averageServiceTimeInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsAgentsTotalServiceTimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      agents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            chats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            serviceTimeDuration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsAgentsAvailableForServiceHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      fullReport: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      agents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            serviceHistory: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  startedAt: Schema.optionalKey(Schema.String),
                  stoppedAt: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            availableTimeInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAppearanceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      appearance: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            group: Schema.optionalKey(Schema.String),
            public: Schema.optionalKey(Schema.Boolean),
            i18nLabel: Schema.optionalKey(Schema.String),
            packageValue: Schema.optionalKey(Schema.Boolean),
            valueSource: Schema.optionalKey(Schema.String),
            hidden: Schema.optionalKey(Schema.Boolean),
            blocked: Schema.optionalKey(Schema.Boolean),
            sorter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            i18nDescription: Schema.optionalKey(Schema.String),
            autocomplete: Schema.optionalKey(Schema.Boolean),
            ts: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            createdAt: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.Boolean),
            secret: Schema.optionalKey(Schema.Boolean),
            section: Schema.optionalKey(Schema.String),
            enterprise: Schema.optionalKey(Schema.Boolean),
            requiredOnWizard: Schema.optionalKey(Schema.Boolean),
            env: Schema.optionalKey(Schema.Boolean),
            enableQuery: Schema.optionalKey(Schema.String),
            editor: Schema.optionalKey(Schema.String),
            packageEditor: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatAppearanceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Struct({ _id: Schema.String, value: Schema.Boolean })),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatBusinessHoursHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      businessHours: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            active: Schema.optionalKey(Schema.Boolean),
            type: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            workHours: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  day: Schema.optionalKey(Schema.String),
                  start: Schema.optionalKey(
                    Schema.Struct({
                      time: Schema.optionalKey(Schema.String),
                      utc: Schema.optionalKey(
                        Schema.Struct({
                          dayOfWeek: Schema.optionalKey(Schema.String),
                          time: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      cron: Schema.optionalKey(
                        Schema.Struct({
                          dayOfWeek: Schema.optionalKey(Schema.String),
                          time: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  finish: Schema.optionalKey(
                    Schema.Struct({
                      time: Schema.optionalKey(Schema.String),
                      utc: Schema.optionalKey(
                        Schema.Struct({
                          dayOfWeek: Schema.optionalKey(Schema.String),
                          time: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      cron: Schema.optionalKey(
                        Schema.Struct({
                          dayOfWeek: Schema.optionalKey(Schema.String),
                          time: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    }),
                  ),
                  open: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
            timezone: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                utc: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            departmentsToApplyBusinessHour: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatBusinessHourHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      businessHour: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          type: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          workHours: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                day: Schema.optionalKey(Schema.String),
                start: Schema.optionalKey(
                  Schema.Struct({
                    time: Schema.optionalKey(Schema.String),
                    utc: Schema.optionalKey(
                      Schema.Struct({
                        dayOfWeek: Schema.optionalKey(Schema.String),
                        time: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    cron: Schema.optionalKey(
                      Schema.Struct({
                        dayOfWeek: Schema.optionalKey(Schema.String),
                        time: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                finish: Schema.optionalKey(
                  Schema.Struct({
                    time: Schema.optionalKey(Schema.String),
                    utc: Schema.optionalKey(
                      Schema.Struct({
                        dayOfWeek: Schema.optionalKey(Schema.String),
                        time: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    cron: Schema.optionalKey(
                      Schema.Struct({
                        dayOfWeek: Schema.optionalKey(Schema.String),
                        time: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                open: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          timezone: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              utc: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatBusinessHoursRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.String.annotate({
        description: 'Enter the business hour ID that you want to delete.',
        jsonSchemaExamples: ['6953aca46ff48667974be88c'],
      }),
      type: Schema.String.annotate({
        description: 'Enter the type of the business hour. It can be `default` or `custom`.',
        jsonSchemaExamples: ['default'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatBusinessHoursSaveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Enter a name for the business hour.',
        jsonSchemaExamples: ['Support Business Hour'],
      }),
      timezoneName: Schema.String.annotate({
        description:
          'Enter the timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
        jsonSchemaExamples: ['Asia/Bangkok'],
      }),
      daysOpen: Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: ['["Monday", "Tuesday", "Wednesday"]'] }),
      ).annotate({
        description: 'Enter the days of the week that the business hour will apply to.',
      }),
      departmentsToApplyBusinessHour: Schema.String.annotate({
        description: 'Enter the department ID to which the business hour must be applied.',
        jsonSchemaExamples: ['68304887113ac52640bc1ca6'],
      }),
      active: Schema.Boolean.annotate({
        description:
          'Enter whether or not the business hour must be active as soon as it is created.',
      }),
      type: Schema.String.annotate({
        description: 'Enter the type of the business hour. It can be `default` or `custom`.',
      }),
      workHours: Schema.Array(
        Schema.Struct({
          day: Schema.String.annotate({
            description: 'Enter the day of the week.',
            jsonSchemaExamples: ['Monday'],
          }),
          start: Schema.String.annotate({
            description: 'Enter the start time of the business hour.',
            jsonSchemaExamples: ['08:00:00'],
          }),
          finish: Schema.String.annotate({
            description: 'Enter the end time of the business hour.',
            jsonSchemaExamples: ['16:00:00'],
          }),
          open: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Enter whether or not this work hour is active. If you set this as `false`, the work hour will not be included in the business hour.',
          }),
        }),
      ).annotate({
        description:
          'Enter the work hours for each open day. Make sure to include the day you have added to the `daysOpen` parameter. Otherwise, it will not be included in the business hour.',
      }),
      _id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Use this parameter to update an existing business hour.',
          jsonSchemaExamples: ['668c72e86dfe572b40b90e30'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationTotalizersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      totalizers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            title: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsAgentsProductivityTotalizersHandler = defineHandler(
  {
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        start: Schema.String,
        end: Schema.String,
        departmentId: Schema.optionalKey(Schema.String),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        totalizers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              title: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
        success: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  },
)

export const getApiV1LivechatAnalyticsDashboardsChatsTotalizersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV1LivechatAnalyticsDashboardsProductivityTotalizersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      totalizers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            title: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      open: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      closed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      queued: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      onhold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsPerAgentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'test.cat': Schema.optionalKey(
        Schema.Struct({
          open: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          closed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsChartsAgentsStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ departmentId: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      offline: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      away: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      busy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      available: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsChartsChatsPerDepartmentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Test: Schema.optionalKey(
        Schema.Struct({
          open: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          closed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      Sales: Schema.optionalKey(
        Schema.Struct({
          open: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          closed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      Finance: Schema.optionalKey(
        Schema.Struct({
          open: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          closed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsChartsTimingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      departmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      response: Schema.optionalKey(
        Schema.Struct({
          avg: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          longest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      reaction: Schema.optionalKey(
        Schema.Struct({
          avg: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          longest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      chatDuration: Schema.optionalKey(
        Schema.Struct({
          avg: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          longest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatLivechatAnalyticsDashboardsChartsDataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01'] }),
      end: Schema.String.annotate({ jsonSchemaExamples: ['2025-10-01'] }),
      chartName: Schema.String.annotate({ jsonSchemaExamples: ['Total_conversations'] }),
      departmentId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['64181a0728384134ed600dcc'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      chartLabel: Schema.optionalKey(Schema.String),
      dataLabels: Schema.optionalKey(Schema.Array(Schema.String)),
      dataPoints: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatInquiriesListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      department: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      inquiries: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatInquiriesTakeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      inquiryId: Schema.String.annotate({ description: 'The inquiry ID.' }),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The user's (agent) ID who is taking the inquiry. The user must have `view-l-room` permission.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatInquiriesQueuedForUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      department: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      inquiries: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            department: Schema.optionalKey(Schema.String),
            message: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            v: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                token: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
              }),
            ),
            t: Schema.optionalKey(Schema.String),
            queueOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            estimatedWaitingTimeQueue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            estimatedServiceTimeAt: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatInquiriesGetOneHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      inquiry: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          rid: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          v: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              token: Schema.optionalKey(Schema.String),
              status: Schema.optionalKey(Schema.String),
              activity: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          t: Schema.optionalKey(Schema.String),
          priorityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          estimatedWaitingTimeQueue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          source: Schema.optionalKey(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
          _updatedAt: Schema.optionalKey(Schema.String),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              md: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          takenAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const putApiV1LivechatInquirySetSLAHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The room ID.' }),
      sla: Schema.String.annotate({ description: 'Name or ID of the SLA policy.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatInquiriesReturnAsInquiryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: 'Enter the room ID that you want to return to the queue.',
      }),
      departmentId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Enter the department ID that the chat is part of.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatIntegrationsSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            autocomplete: Schema.optionalKey(Schema.Boolean),
            blocked: Schema.optionalKey(Schema.Boolean),
            createdAt: Schema.optionalKey(Schema.String),
            group: Schema.optionalKey(Schema.String),
            hidden: Schema.optionalKey(Schema.Boolean),
            i18nDescription: Schema.optionalKey(Schema.String),
            i18nLabel: Schema.optionalKey(Schema.String),
            packageValue: Schema.optionalKey(Schema.String),
            secret: Schema.optionalKey(Schema.Boolean),
            section: Schema.optionalKey(Schema.String),
            sorter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            ts: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.String),
            valueSource: Schema.optionalKey(Schema.String),
            meteorSettingsValue: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatQueueHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      departmentId: Schema.optionalKey(Schema.String),
      agentId: Schema.optionalKey(Schema.String),
      includeOfflineAgents: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      queue: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            chats: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            user: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
              }),
            ),
            department: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatSmsIncomingServiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ service: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      From: Schema.optionalKey(Schema.String),
      To: Schema.optionalKey(Schema.String),
      Body: Schema.optionalKey(Schema.String),
      ToCountry: Schema.optionalKey(Schema.String),
      ToState: Schema.optionalKey(Schema.String),
      ToCity: Schema.optionalKey(Schema.String),
      ToZip: Schema.optionalKey(Schema.String),
      FromCountry: Schema.optionalKey(Schema.String),
      FromState: Schema.optionalKey(Schema.String),
      FromCity: Schema.optionalKey(Schema.String),
      FromZip: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1LivechatConfigRoutingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
        Schema.Struct({
          previewRoom: Schema.optionalKey(Schema.Boolean),
          showConnecting: Schema.optionalKey(Schema.Boolean),
          showQueue: Schema.optionalKey(Schema.Boolean),
          showQueueLink: Schema.optionalKey(Schema.Boolean),
          returnQueue: Schema.optionalKey(Schema.Boolean),
          enableTriggerAction: Schema.optionalKey(Schema.Boolean),
          autoAssignAgent: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatTriggersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      triggers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            enabled: Schema.optionalKey(Schema.Boolean),
            runOnce: Schema.optionalKey(Schema.Boolean),
            conditions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            actions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String),
                  params: Schema.optionalKey(
                    Schema.Struct({
                      sender: Schema.optionalKey(Schema.String),
                      msg: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatTriggersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If you want to update a trigger, enter the trigger ID.',
          jsonSchemaExamples: ['65fa8f42482d68e364'],
        }),
      ),
      name: Schema.String.annotate({
        description: 'Enter a name for the trigger.',
        jsonSchemaExamples: ['test-trigger'],
      }),
      description: Schema.String.annotate({
        description: 'Enter a description for the trigger.',
        jsonSchemaExamples: ['Test trigger with the endpoint.'],
      }),
      enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description: 'Whether the trigger is enabled for use or not.',
      }),
      runOnce: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Whether the trigger will be run only once for each visitor.',
      }),
      conditions: Schema.Array(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The condition that should take place for the trigger to execute. The possible values are:\n* `time-on-site`: The amount of time a visitor is on the site.\n* `page-url`: The site URL that a visitor visits.\n* `chat-opened-by-visitor`: The chat is opened by the visitor.\n* `after-guest-registration`: The guest is registered to the chat.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.String]).annotate({
              description:
                'Enter the value of the `page-url` (string) or the `time-on-site`, in seconds (number). Otherwise, you can enter `null`.',
            }),
          ),
        }),
      ).annotate({ description: 'Enter the conditions for the trigger to execute.' }),
      actions: Schema.Array(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the trigger action that takes place. The possible values are:\r\n* `send-message`: A message is sent to the visitor.\r\n* `use-external-service`: An external service is used for the trigger action.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Struct({
              sender: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The sender of the trigger action. The possible values are:\r\n* `queue`: Impersonate the next available agent in the queue.\r\n* `custom`: Use a specific agent or bot.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Enter the name of the agent or bot that you want to use, if the `sender` is `custom`.',
                }),
              ),
              msg: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Enter a message for the visitor, if the action `name` is `send-message`.',
                }),
              ),
              serviceUrl: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Enter the external service URL you want to use, if the action `name` is `use-external-service`.',
                  jsonSchemaExamples: ['http://localhost:3000/api/vX'],
                }),
              ),
              serviceTimeout: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Enter the service timeout value, in seconds, if the action `name` is `use-external-service`.',
                  jsonSchemaExamples: [5000],
                }),
              ),
              serviceFallbackMessage: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Enter a message when the service is not accessible, if the action `name` is `use-external-service`.',
                  jsonSchemaExamples: ['Were sorry, we cannot complete your request'],
                }),
              ),
            }).annotate({ description: 'Enter the parameter values for the trigger action.' }),
          ),
        }),
      ).annotate({ description: 'The actions that take place once the trigger is executed.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatTriggersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      trigger: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          runOnce: Schema.optionalKey(Schema.Boolean),
          conditions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          actions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                params: Schema.optionalKey(
                  Schema.Struct({
                    sender: Schema.optionalKey(Schema.String),
                    msg: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiV1LivechatTriggersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatTriggersExternalServiceTestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhookUrl: Schema.String.annotate({
        description: 'Enter the external webhook URL.',
        jsonSchemaExamples: ['https://webhook.site/2f5df6a1-592c-4d9f-8f36-ab15ca3caf23'],
      }),
      timeout: Schema.String.annotate({
        description:
          'Enter the time in milliseconds to wait for the external service to respond before cancelling the request.',
        jsonSchemaExamples: ['10000'],
      }),
      fallbackMessage: Schema.String.pipe(
        Schema.withDecodingDefault(Effect.succeed('Request timeout')),
      ).annotate({ description: 'Enter the message to send after the timeout ends.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      triggerId: Schema.optionalKey(Schema.String),
      response: Schema.optionalKey(
        Schema.Struct({
          statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          contents: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                msg: Schema.optionalKey(Schema.String),
                order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatMonitorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  address: Schema.optionalKey(Schema.String),
                  verified: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
            status: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            statusLivechat: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatMonitorsUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      emails: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            address: Schema.optionalKey(Schema.String),
            verified: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      statusLivechat: Schema.optionalKey(Schema.String),
      livechat: Schema.optionalKey(
        Schema.Struct({ maxNumberSimultaneousChat: Schema.optionalKey(Schema.String) }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatMonitorsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String.annotate({
        description: 'Enter the username that you want to remove as the monitor.',
        jsonSchemaExamples: ['test.user'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatMonitorsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String.annotate({
        description: 'Enter the username that you want to add as monitor.',
        jsonSchemaExamples: ['test.user'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      roles: Schema.optionalKey(Schema.Array(Schema.String)),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatPrioritiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      text: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      priorities: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            i18n: Schema.optionalKey(Schema.String),
            sortItem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            dirty: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatPrioritiesPriorityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ priorityId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      i18n: Schema.optionalKey(Schema.String),
      sortItem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      dirty: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const putApiV1LivechatPrioritiesPriorityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ priorityId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String.annotate({ description: 'The name of the priority.' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatPrioritiesResetHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      reset: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatPrioritiesResetHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      text: Schema.optionalKey(Schema.String),
      department: Schema.optionalKey(Schema.String),
      viewAll: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            departments: Schema.optionalKey(Schema.Array(Schema.String)),
            _updatedAt: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tagId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      departments: Schema.optionalKey(Schema.Array(Schema.String)),
      _updatedAt: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatTagsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'Enter the tag ID that you want to delete.',
        jsonSchemaExamples: ['682223ba30c9c71254e46012'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatTagsSaveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagData: Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Enter a name for the tag.',
            jsonSchemaExamples: ['Support'],
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: "Enter the tag's description.",
            jsonSchemaExamples: ['Tag for support team'],
          }),
        ),
      }),
      tagDepartments: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['["68304887113ac52640bc1ca6"]'] }),
        ).annotate({ description: 'Enter the department IDs that can use this tag.' }),
      ),
      _id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Use this parameter to update an existing tag.',
          jsonSchemaExamples: ['69536b596ff48667974be868'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      departments: Schema.optionalKey(Schema.Array(Schema.String)),
      _id: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatUnitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      units: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            visibility: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            numMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatUnitsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      unitData: Schema.Struct({
        name: Schema.String.annotate({
          description: 'The name of the unit that you are creating.',
          jsonSchemaExamples: ['unitxx2'],
        }),
        visibility: Schema.String.annotate({
          description: 'The visibility of the unit. For example, `public` or `private`.',
        }),
      }).annotate({ description: 'The object containing the unit information.' }),
      unitMonitors: Schema.Array(
        Schema.Struct({
          monitorId: Schema.String.annotate({
            description: 'The monitor ID that you want to add to the unit.',
            jsonSchemaExamples: ['GT67Tv6x5p5y5xZWN'],
          }),
          username: Schema.String.annotate({
            description: 'The user name of the monitor.',
            jsonSchemaExamples: ['testerio'],
          }),
        }),
      ).annotate({ description: 'The object containing the unit monitors information.' }),
      unitDepartments: Schema.Array(
        Schema.Struct({
          departmentId: Schema.String.annotate({
            description: 'The department ID that you want to add to the unit.',
            jsonSchemaExamples: ['CgM4vfNNtj8t4QEMd'],
          }),
        }),
      ).annotate({ description: 'The object containing the department information.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      visibility: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      numMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      _updatedAt: Schema.optionalKey(Schema.String),
      _id: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatUnitsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      visibility: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      numMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      _updatedAt: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatUnitsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      unitData: Schema.Struct({
        name: Schema.String.annotate({
          description: 'The name of the unit that you are creating.',
        }),
        visibility: Schema.String.annotate({
          description: 'The visibility of the unit. For example, `public` or `private`.',
        }),
      }).annotate({ description: 'The object containing the unit data.' }),
      unitMonitors: Schema.Array(
        Schema.Struct({
          monitorId: Schema.String.annotate({
            description: 'The monitor ID that you want to add to the unit.',
          }),
          username: Schema.String.annotate({ description: 'The user name of the monitor.' }),
        }),
      ).annotate({ description: 'The object containing the unit monitors information.' }),
      unitDepartments: Schema.Array(
        Schema.Struct({
          departmentId: Schema.String.annotate({
            description: 'The department ID that you want to add to the unit.',
          }),
        }),
      ).annotate({ description: 'The object containing the department information.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      visibility: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      numMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      numDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      _updatedAt: Schema.optionalKey(Schema.String),
      _id: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiV1LivechatUnitsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1LivechatUnitsUnitIdMonitorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ unitId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            monitorId: Schema.optionalKey(Schema.String),
            unitId: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatUnitsUnitIdDepartmentsAvailableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ unitId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      text: Schema.optionalKey(Schema.String),
      onlyMyDepartments: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            enabled: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            showOnRegistration: Schema.optionalKey(Schema.Boolean),
            showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
            requestTagBeforeClosingChat: Schema.optionalKey(Schema.Boolean),
            email: Schema.optionalKey(Schema.String),
            chatClosingTags: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            offlineMessageChannelName: Schema.optionalKey(Schema.String),
            abandonedRoomsCloseCustomMessage: Schema.optionalKey(Schema.String),
            waitingQueueMessage: Schema.optionalKey(Schema.String),
            departmentsAllowedToForward: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            fallbackForwardDepartment: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.String),
            ancestors: Schema.optionalKey(Schema.Array(Schema.String)),
            parentId: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatUnitsUnitIdDepartmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ unitId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      departments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            enabled: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            showOnRegistration: Schema.optionalKey(Schema.Boolean),
            showOnOfflineForm: Schema.optionalKey(Schema.Boolean),
            requestTagBeforeClosingChat: Schema.optionalKey(Schema.Boolean),
            email: Schema.optionalKey(Schema.String),
            chatClosingTags: Schema.optionalKey(Schema.Array(Schema.String)),
            offlineMessageChannelName: Schema.optionalKey(Schema.String),
            maxNumberSimultaneousChat: Schema.optionalKey(Schema.String),
            visitorInactivityTimeoutInSeconds: Schema.optionalKey(Schema.String),
            abandonedRoomsCloseCustomMessage: Schema.optionalKey(Schema.String),
            waitingQueueMessage: Schema.optionalKey(Schema.String),
            departmentsAllowedToForward: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            numAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            ancestors: Schema.optionalKey(Schema.Array(Schema.String)),
            parentId: Schema.optionalKey(Schema.String),
            fallbackForwardDepartment: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            label: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByDepartmentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String,
      end: Schema.String,
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            label: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      unspecified: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            label: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      unspecified: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsByAgentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            label: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      unspecified: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatAnalyticsDashboardsConversationsBySourceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.annotate({ jsonSchemaExamples: ['2025-06-01'] }),
      end: Schema.String.annotate({ jsonSchemaExamples: ['2025-12-01'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            label: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatSlaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sla: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            dueTimeInMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatSlaHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the SLA policy.' }),
      description: Schema.String.annotate({ description: 'The SLA description.' }),
      dueTimeInMinutes: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The SLA due time.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sla: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          dueTimeInMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          _id: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slaId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      dueTimeInMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      _updatedAt: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const putApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slaId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sla: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          dueTimeInMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          _updatedAt: Schema.optionalKey(Schema.String),
          _id: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiV1LivechatSlaSlaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slaId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatVisitorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      visitor: Schema.Struct({
        name: Schema.optionalKey(Schema.String.annotate({ description: "The visitor's name." })),
        email: Schema.optionalKey(Schema.String.annotate({ description: "The visitor's email." })),
        department: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The department that the visitor wants to register to.',
          }),
        ),
        token: Schema.String.annotate({
          description: 'Enter a random unique string as the visitor token.',
        }),
        phone: Schema.optionalKey(
          Schema.String.annotate({ description: "The visitor's phone number." }),
        ),
        username: Schema.optionalKey(
          Schema.String.annotate({ description: "The agent's username." }),
        ),
        customFields: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['address'] })),
              value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Rocket.Chat street'] }),
              ),
              overwrite: Schema.optionalKey(Schema.Boolean),
            }),
          ).annotate({
            description:
              'Enter the custom field key, value, and whether you want to overwrite this information.',
          }),
        ),
      }).annotate({ description: 'Enter the body parameters in the `visitor` object.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      visitor: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(
            Schema.Array(Schema.Struct({ phoneNumber: Schema.optionalKey(Schema.String) })),
          ),
          token: Schema.optionalKey(Schema.String),
          visitorEmails: Schema.optionalKey(
            Schema.Array(Schema.Struct({ address: Schema.optionalKey(Schema.String) })),
          ),
          department: Schema.optionalKey(Schema.String),
          externalIds: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                appId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'ID of the omnichannel app that registered this identifier.',
                  }),
                ),
                entityId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'External identifier value (e.g. Meta BSUID).',
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description: 'Optional app-specific metadata (e.g. WhatsApp username).',
                  }),
                ),
              }),
            ).annotate({
              description:
                "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatVisitorTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      visitor: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(
            Schema.Array(Schema.Struct({ phoneNumber: Schema.optionalKey(Schema.String) })),
          ),
          visitorEmails: Schema.optionalKey(
            Schema.Array(Schema.Struct({ address: Schema.optionalKey(Schema.String) })),
          ),
          name: Schema.optionalKey(Schema.String),
          livechatData: Schema.optionalKey(
            Schema.Struct({ address: Schema.optionalKey(Schema.String) }),
          ),
          externalIds: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                appId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'ID of the omnichannel app that registered this identifier.',
                  }),
                ),
                entityId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'External identifier value (e.g. Meta BSUID).',
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description: 'Optional app-specific metadata (e.g. WhatsApp username).',
                  }),
                ),
              }),
            ).annotate({
              description:
                "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiV1LivechatVisitorTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      visitor: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatVisitorsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ visitorId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      visitor: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(
            Schema.Array(Schema.Struct({ phoneNumber: Schema.optionalKey(Schema.String) })),
          ),
          visitorEmails: Schema.optionalKey(
            Schema.Array(Schema.Struct({ address: Schema.optionalKey(Schema.String) })),
          ),
          department: Schema.optionalKey(Schema.String),
          externalIds: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                appId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'ID of the omnichannel app that registered this identifier.',
                  }),
                ),
                entityId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'External identifier value (e.g. Meta BSUID).',
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description: 'Optional app-specific metadata (e.g. WhatsApp username).',
                  }),
                ),
              }),
            ).annotate({
              description:
                "Channel-specific external identifiers (e.g. WhatsApp BSUID). Set by omnichannel apps via apps-engine, not through this REST endpoint's request body.",
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatVisitorTokenRoomHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rooms: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            cl: Schema.optionalKey(Schema.Boolean),
            servedBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatVisitorsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      term: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      visitors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            visitorEmails: Schema.optionalKey(
              Schema.Array(Schema.Struct({ address: Schema.optionalKey(Schema.String) })),
            ),
            lastChat: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatVisitorsPagesVisitedRoomIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      pages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            msg: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            groupable: Schema.optionalKey(Schema.Boolean),
            navigation: Schema.optionalKey(
              Schema.Struct({
                page: Schema.optionalKey(
                  Schema.Struct({
                    change: Schema.optionalKey(Schema.String),
                    title: Schema.optionalKey(Schema.String),
                    location: Schema.optionalKey(
                      Schema.Struct({ href: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
                token: Schema.optionalKey(Schema.String),
              }),
            ),
            expireAt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _updatedAt: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatVisitorsChatHistoryRoomRoomIdVisitorVisitorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ roomId: Schema.String, visitorId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      history: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            lm: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            departmentId: Schema.optionalKey(Schema.String),
            v: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
                lastMessageTs: Schema.optionalKey(Schema.String),
              }),
            ),
            cl: Schema.optionalKey(Schema.Boolean),
            open: Schema.optionalKey(Schema.Boolean),
            _updatedAt: Schema.optionalKey(Schema.String),
            departmentAncestors: Schema.optionalKey(Schema.Array(Schema.String)),
            lastMessage: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                rid: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                alias: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                unread: Schema.optionalKey(Schema.Boolean),
                _updatedAt: Schema.optionalKey(Schema.String),
                urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                md: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
                newRoom: Schema.optionalKey(Schema.Boolean),
                showConnecting: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            metrics: Schema.optionalKey(
              Schema.Struct({
                reaction: Schema.optionalKey(
                  Schema.Struct({
                    fd: Schema.optionalKey(Schema.String),
                    ft: Schema.optionalKey(Schema.Number),
                    tt: Schema.optionalKey(Schema.Number),
                  }),
                ),
                response: Schema.optionalKey(
                  Schema.Struct({
                    avg: Schema.optionalKey(Schema.Number),
                    fd: Schema.optionalKey(Schema.String),
                    ft: Schema.optionalKey(Schema.Number),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    tt: Schema.optionalKey(Schema.Number),
                  }),
                ),
                v: Schema.optionalKey(Schema.Struct({ lq: Schema.optionalKey(Schema.String) })),
              }),
            ),
            waitingResponse: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatVisitorsSearchChatsRoomRoomIdVisitorVisitorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ roomId: Schema.String, visitorId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      searchText: Schema.optionalKey(Schema.String),
      closedChatsOnly: Schema.optionalKey(Schema.String),
      servedChatsOnly: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      history: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            fname: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            v: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
                lastMessageTs: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatVisitorsAutocompleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ selector: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            custom_name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatVisitorStatusHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({
        description: 'The visitor token.',
        jsonSchemaExamples: ['54fc5544030bcecda0533'],
      }),
      status: Schema.String.annotate({
        description: "The visitor's new status. Use `online`, `away`, `busy`, or `offline`.",
        jsonSchemaExamples: ['busy'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1CannedResponsesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      shortcut: Schema.optionalKey(Schema.String),
      text: Schema.optionalKey(Schema.String),
      scope: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
      departmentId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      createdBy: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cannedResponses: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            shortcut: Schema.optionalKey(Schema.String),
            text: Schema.optionalKey(Schema.String),
            scope: Schema.optionalKey(Schema.String),
            createdBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            _createdAt: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            tags: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1CannedResponsesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      shortcut: Schema.String.annotate({
        description: 'The shortcut to trigger the message snippet.',
      }),
      text: Schema.String.annotate({ description: 'The message snippet.' }),
      scope: Schema.String.annotate({
        description:
          'The scope of the canned response. It can either be global, user or department.',
      }),
      tags: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'The tags for your canned response.' }),
      ),
      departmentId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The departmentId where the canned response belongs to. It is required if the scope is department.',
        }),
      ),
      _id: Schema.optionalKey(Schema.String.annotate({ description: "The canned response's ID." })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1CannedResponsesGetHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      responses: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            shortcut: Schema.optionalKey(Schema.String),
            text: Schema.optionalKey(Schema.String),
            scope: Schema.optionalKey(Schema.String),
            departmentId: Schema.optionalKey(Schema.String),
            createdBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            _createdAt: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1CannedResponsesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cannedResponse: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          shortcut: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _createdAt: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiV1CannedResponsesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatMessageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({
        description: 'The visitor token.',
        jsonSchemaExamples: ['iNKE8a6k6cjbqWhWd'],
      }),
      rid: Schema.String.annotate({
        description: 'The room ID.',
        jsonSchemaExamples: ['zRAeTszXor8CCPceB'],
      }),
      msg: Schema.String.annotate({
        description: 'The message to send to the visitor.',
        jsonSchemaExamples: ['Hello World!'],
      }),
      _id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If you do not enter any value, a message ID is automatically generated. If you want to override the message ID in the database with your own, enter a random unique string.',
          jsonSchemaExamples: ['abcdje928390'],
        }),
      ),
      agent: Schema.optionalKey(
        Schema.Struct({
          agentId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'Enter the ID and the username of the agent to whom you want to send the message.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          rid: Schema.optionalKey(Schema.String),
          msg: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
          urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          md: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatMessagesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      visitor: Schema.Struct({ token: Schema.optionalKey(Schema.String) }).annotate({
        description: 'The vistor token.',
      }),
      messages: Schema.Array(Schema.Struct({ msg: Schema.optionalKey(Schema.String) })).annotate({
        description: 'The array of messages.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            username: Schema.optionalKey(Schema.String),
            msg: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, rid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          rid: Schema.optionalKey(Schema.String),
          msg: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          unread: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          md: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const putApiV1LivechatMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The visitor token.',
          jsonSchemaExamples: ['iNKE8a6k6cjbqWhWd'],
        }),
      ),
      rid: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The room ID.',
          jsonSchemaExamples: ['zRAeTszXor8CCPceB'],
        }),
      ),
      msg: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The updated message that you want to send.',
          jsonSchemaExamples: ['editing a livechat message...'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          msg: Schema.optionalKey(Schema.String),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          ls: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiV1LivechatMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({ description: 'The visitor token.' }),
      rid: Schema.String.annotate({ description: 'The room ID.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          ls: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatMessagesHistoryRidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      ls: Schema.optionalKey(Schema.Unknown),
      end: Schema.optionalKey(Schema.Unknown),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            msg: Schema.optionalKey(Schema.String),
            token: Schema.optionalKey(Schema.String),
            alias: Schema.optionalKey(Schema.String),
            ls: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            _updatedAt: Schema.optionalKey(Schema.String),
            editedAt: Schema.optionalKey(Schema.String),
            editedBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1LivechatOfflineMessageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Message name.' }),
      email: Schema.String.annotate({ description: 'The visitor email.' }),
      message: Schema.String.annotate({ description: 'Message text.' }),
      department: Schema.String.annotate({ description: 'The department name.' }),
      host: Schema.String.annotate({ description: 'The username of the agent.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LivechatRidMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      searchTerm: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            msg: Schema.optionalKey(Schema.String),
            groupable: Schema.optionalKey(Schema.Boolean),
            file: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                format: Schema.optionalKey(Schema.String),
              }),
            ),
            files: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                  type: Schema.optionalKey(Schema.String),
                  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  format: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  title_link: Schema.optionalKey(Schema.String),
                  title_link_download: Schema.optionalKey(Schema.Boolean),
                  image_dimensions: Schema.optionalKey(
                    Schema.Struct({
                      width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                  image_preview: Schema.optionalKey(Schema.String),
                  image_url: Schema.optionalKey(Schema.String),
                  image_type: Schema.optionalKey(Schema.String),
                  image_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  type: Schema.optionalKey(Schema.String),
                  description: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            md: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
            ),
            token: Schema.optionalKey(Schema.String),
            alias: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1OmnichannelIntegrationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      LivechatWebhookUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The destination webhook URL where the data will be sent.',
        }),
      ),
      LivechatSecretToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A secret token that can be used to verify the webhook.',
        }),
      ),
      LivechatHttpTimeout: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'The request timeout value' }),
      ),
      LivechatWebhookOnStart: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to true, data is sent to the configured webhook URL each time a new chat starts.',
        }),
      ),
      LivechatWebhookOnClose: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to true, data is sent to the configured webhook URL each time a chat is closed.',
        }),
      ),
      LivechatWebhookOnChatTaken: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to true, data is sent to the configured webhook URL each time a chat is taken.',
        }),
      ),
      LivechatWebhookOnChatQueued: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to true, data is sent to the configured webhook URL each time a chat is queued.',
        }),
      ),
      LivechatWebhookOnForward: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to true, data is sent to the configured webhook URL each time a chat is forwarded.',
        }),
      ),
      LivechatWebhookOnOfflineMsg: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to true, data is sent to the configured webhook URL each time offline messages are sent.',
        }),
      ),
      LivechatWebhookOnVisitorMessage: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to true, data is sent to the configured webhook URL each time a visitor sends a message.',
        }),
      ),
      LivechatWebhookOnAgentMessage: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When set to true, data is sent to the configured webhook URL each time an agent sends a message.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1LivechatWebhookTestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})
