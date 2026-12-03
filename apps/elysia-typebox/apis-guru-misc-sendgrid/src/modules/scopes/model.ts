import { t, type UnwrapSchema } from 'elysia'

export const ScopesModel = {
  GET_scopesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GET_scopesResponse200: t.Object({
    scopes: t.Array(t.String(), {
      uniqueItems: true,
      description: 'The list of scopes for which this user has access.',
    }),
  }),
  GET_scopesResponse401: t.Object({
    errors: t.Array(
      t.Object({
        field: t.Optional(t.Unknown()),
        message: t.String({ description: 'Explains why the scopes cannot be returned.' }),
      }),
      {
        description:
          "This 401 response indicates that the user making the call doesn't have the authorization to view the list of scopes.",
      },
    ),
  }),
  GET_scopesResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETV3ScopesRequestsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  GETV3ScopesRequestsResponse200: t.Array(
    t.Object({
      email: t.Optional(t.String({ description: "Teammate's email" })),
      first_name: t.Optional(t.String({ description: "Teammate's first name" })),
      id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Request ID' })),
      last_name: t.Optional(t.String({ description: "Teammate's last name" })),
      scope_group_name: t.Optional(
        t.String({
          description:
            'Name of group of scopes associated to page teammate is requesting access to',
        }),
      ),
      username: t.Optional(t.String({ description: "Teammate's username" })),
    }),
  ),
  DELETEV3ScopesRequestsRequestIdParams: t.Object({ request_id: t.String() }),
  DELETEV3ScopesRequestsRequestIdResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  PATCHV3ScopesRequestsApproveIdParams: t.Object({ request_id: t.String() }),
  PATCHV3ScopesRequestsApproveIdResponse200: t.Object({
    scope_group_name: t.Optional(
      t.String({ description: 'name of feature teammate will be given access to' }),
    ),
  }),
  PATCHV3ScopesRequestsApproveIdResponse401: t.Object({}),
  PATCHV3ScopesRequestsApproveIdResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
} as const

export type ScopesModel = { [k in keyof typeof ScopesModel]: UnwrapSchema<(typeof ScopesModel)[k]> }
