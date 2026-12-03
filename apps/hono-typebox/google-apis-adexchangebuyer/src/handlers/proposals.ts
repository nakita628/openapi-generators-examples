import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AddOrderDealsRequestSchema,
  AddOrderNotesRequestSchema,
  CreateOrdersRequestSchema,
  DeleteOrderDealsRequestSchema,
  EditAllOrderDealsRequestSchema,
  ProposalSchema,
} from '../components'

export const proposalsHandler = new Hono()
  .post(
    '/proposals/insert',
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CreateOrdersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/search',
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
        pqlQuery: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/:proposalId',
    tbValidator('param', Type.Object({ proposalId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/:proposalId/deals',
    tbValidator('param', Type.Object({ proposalId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
        pqlQuery: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/delete',
    tbValidator('param', Type.Object({ proposalId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DeleteOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/insert',
    tbValidator('param', Type.Object({ proposalId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AddOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/deals/update',
    tbValidator('param', Type.Object({ proposalId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EditAllOrderDealsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/proposals/:proposalId/notes',
    tbValidator('param', Type.Object({ proposalId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
        pqlQuery: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/notes/insert',
    tbValidator('param', Type.Object({ proposalId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AddOrderNotesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proposals/:proposalId/setupcomplete',
    tbValidator('param', Type.Object({ proposalId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proposals/:proposalId/:revisionNumber/:updateAction',
    tbValidator(
      'param',
      Type.Object({
        proposalId: Type.String(),
        revisionNumber: Type.String(),
        updateAction: Type.Union([
          Type.Literal('accept'),
          Type.Literal('cancel'),
          Type.Literal('propose'),
          Type.Literal('proposeAndAccept'),
          Type.Literal('unknownAction'),
          Type.Literal('updateNonTerms'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ProposalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proposals/:proposalId/:revisionNumber/:updateAction',
    tbValidator(
      'param',
      Type.Object({
        proposalId: Type.String(),
        revisionNumber: Type.String(),
        updateAction: Type.Union([
          Type.Literal('accept'),
          Type.Literal('cancel'),
          Type.Literal('propose'),
          Type.Literal('proposeAndAccept'),
          Type.Literal('unknownAction'),
          Type.Literal('updateNonTerms'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ProposalSchema),
    (c) => { throw new Error('Not implemented') },
  )
