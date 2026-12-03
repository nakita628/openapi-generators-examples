import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v4Handler = new Hono()
  .get(
    '/v4/aliases',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.Optional(
          Type.Union([Type.Array(Type.Any()), Type.String()], {
            description: 'Get only aliases of the given domain name',
            examples: ['my-test-domain.com'],
          }),
        ),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectId: Type.Optional(
          Type.String({
            description: 'Filter aliases from the given `projectId`',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        ),
        since: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        until: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rollbackDeploymentId: Type.Optional(
          Type.String({
            description: 'Get aliases that would be rolled back for the given deployment',
            examples: ['dpl_XXX'],
          }),
        ),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/aliases/:idOrAlias',
    tbValidator(
      'param',
      Type.Object({
        idOrAlias: Type.String({
          description: 'The alias or alias ID to be retrieved',
          examples: ['example.vercel.app'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectId: Type.Optional(
          Type.String({
            description: 'Get the alias only if it is assigned to the provided project ID',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        ),
        since: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        until: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/domains',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            method: Type.String({
              description: 'The domain operation to perform.',
              examples: ['move-in'],
            }),
            name: Type.String({
              description: 'The domain name you want to add.',
              examples: ['example.com'],
            }),
            token: Type.Optional(
              Type.String({
                description: 'The move-in token from Move Requested email.',
                examples: ['fdhfr820ad#@FAdlj$$'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            authCode: Type.Optional(
              Type.String({
                description: 'The authorization code assigned to the domain.',
                examples: ['fdhfr820ad#@FAdlj$$'],
              }),
            ),
            expectedPrice: Type.Optional(
              Type.Number({
                description: 'The price you expect to be charged for the required 1 year renewal.',
                examples: [8],
              }),
            ),
            method: Type.String({
              description: 'The domain operation to perform.',
              examples: ['transfer-in'],
            }),
            name: Type.String({
              description: 'The domain name you want to add.',
              examples: ['example.com'],
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            cdnEnabled: Type.Optional(
              Type.Boolean({
                description: 'Whether the domain has the Vercel Edge Network enabled or not.',
                examples: [true],
              }),
            ),
            method: Type.Optional(
              Type.String({ description: 'The domain operation to perform.', examples: ['add'] }),
            ),
            name: Type.String({
              description: 'The domain name you want to add.',
              examples: ['example.com'],
            }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/domains/buy',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          expectedPrice: Type.Optional(
            Type.Number({
              description: 'The price you expect to be charged for the purchase.',
              examples: [10],
            }),
          ),
          name: Type.String({
            description: 'The domain name to purchase.',
            examples: ['example.com'],
          }),
          renew: Type.Optional(
            Type.Boolean({
              description: 'Indicates whether the domain should be automatically renewed.',
              examples: [true],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/price',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String({
          description: 'The name of the domain for which the price needs to be checked.',
          examples: ['example.com'],
        }),
        type: Type.Optional(
          Type.Union([Type.Literal('new'), Type.Literal('renewal')], {
            description: 'In which status of the domain the price needs to be checked.',
            examples: ['new'],
          }),
        ),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/status',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String({
          description: 'The name of the domain for which we would like to check the status.',
          examples: ['example.com'],
        }),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/:domain/records',
    tbValidator('param', Type.Object({ domain: Type.String({ examples: ['example.com'] }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Type.String({
            description: 'Maximum number of records to list from a request.',
            examples: [20],
          }),
        ),
        since: Type.Optional(
          Type.String({
            description: 'Get records created after this JavaScript timestamp.',
            examples: [1609499532000],
          }),
        ),
        until: Type.Optional(
          Type.String({
            description: 'Get records created before this JavaScript timestamp.',
            examples: [1612264332000],
          }),
        ),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
