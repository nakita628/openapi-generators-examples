import { t, type UnwrapSchema } from 'elysia'
import { AccountSchema, ProblemResponseSchema } from '../../components/schemas'

export const AccountsModel = {
  accounts_listQuery: t.Object({
    id: t.Optional(t.Array(t.String(), { example: 'id1,id2,id3' })),
    state: t.Optional(t.String()),
    state__is_not: t.Optional(t.String()),
    managing_account: t.Optional(t.String()),
    billable: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    external_ref: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  accounts_listResponse200: t.Array(AccountSchema),
  accounts_listResponse400: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/validation-error.html')),
    }),
    t.Unknown(),
  ]),
  accounts_listResponse401: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(
        t.UnionEnum(
          [
            'https://errors.ix-api.net/v2/authentication-error.html',
            'https://errors.ix-api.net/v2/signature-expired.html',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  accounts_listResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  accounts_createResponse400: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/validation-error.html')),
    }),
    t.Unknown(),
  ]),
  accounts_createResponse401: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(
        t.UnionEnum(
          [
            'https://errors.ix-api.net/v2/authentication-error.html',
            'https://errors.ix-api.net/v2/signature-expired.html',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  accounts_createResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  accounts_readParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  accounts_readResponse401: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(
        t.UnionEnum(
          [
            'https://errors.ix-api.net/v2/authentication-error.html',
            'https://errors.ix-api.net/v2/signature-expired.html',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  accounts_readResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  accounts_readResponse404: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/not-found.html')),
    }),
    t.Unknown(),
  ]),
  accounts_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  accounts_updateResponse400: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/validation-error.html')),
    }),
    t.Unknown(),
  ]),
  accounts_updateResponse401: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(
        t.UnionEnum(
          [
            'https://errors.ix-api.net/v2/authentication-error.html',
            'https://errors.ix-api.net/v2/signature-expired.html',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  accounts_updateResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  accounts_updateResponse404: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/not-found.html')),
    }),
    t.Unknown(),
  ]),
  accounts_destroyParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  accounts_destroyResponse401: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(
        t.UnionEnum(
          [
            'https://errors.ix-api.net/v2/authentication-error.html',
            'https://errors.ix-api.net/v2/signature-expired.html',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  accounts_destroyResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  accounts_destroyResponse404: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/not-found.html')),
    }),
    t.Unknown(),
  ]),
  accounts_partial_updateParams: t.Object({ id: t.String({ title: '', description: '' }) }),
  accounts_partial_updateResponse400: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/validation-error.html')),
    }),
    t.Unknown(),
  ]),
  accounts_partial_updateResponse401: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(
        t.UnionEnum(
          [
            'https://errors.ix-api.net/v2/authentication-error.html',
            'https://errors.ix-api.net/v2/signature-expired.html',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  accounts_partial_updateResponse403: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/permission-denied.html')),
    }),
    t.Unknown(),
  ]),
  accounts_partial_updateResponse404: t.Intersect([
    ProblemResponseSchema,
    t.Object({
      status: t.Optional(t.Unknown()),
      title: t.Optional(t.Unknown()),
      type: t.Optional(t.Literal('https://errors.ix-api.net/v2/not-found.html')),
    }),
    t.Unknown(),
  ]),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
