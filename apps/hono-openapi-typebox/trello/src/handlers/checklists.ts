import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TrelloIDSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const checklistsHandler = new Hono()
  .post(
    '/checklists',
    describeRoute({
      tags: [],
      summary: 'Create a Checklist',
      description: '',
      operationId: 'post-checklists',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          idCard: TrelloIDSchema,
          name: Type.Optional(Type.String({ minLength: 1, maxLength: 16384 })),
          pos: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
          ),
          idChecklistSource: Type.Optional(TrelloIDSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Checklist',
      description: '',
      operationId: 'get-checklists-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cards: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('closed'),
                Type.Literal('none'),
                Type.Literal('open'),
                Type.Literal('visible'),
              ],
              { default: 'none' },
            ),
          ),
          checkItems: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'all' }),
          ),
          checkItem_fields: Type.Optional(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('name'),
              Type.Literal('nameData'),
              Type.Literal('pos'),
              Type.Literal('state'),
              Type.Literal('type'),
              Type.Literal('due'),
              Type.Literal('dueReminder'),
              Type.Literal('idMember'),
            ]),
          ),
          fields: Type.Optional(Type.String({ default: 'all' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Checklist',
      description: 'Update an existing checklist.',
      operationId: 'put-checlists-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          pos: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:id',
    describeRoute({
      tags: [],
      summary: 'Delete a Checklist',
      description: 'Delete a checklist',
      operationId: 'delete-checklists-id',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get field on a Checklist',
      description: '',
      operationId: 'get-checklists-id-field',
      security: [{ OAuth2: ['read:board:trello'] }],
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: TrelloIDSchema,
          field: Type.Union([Type.Literal('name'), Type.Literal('pos')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Update field on a Checklist',
      description: '',
      operationId: 'put-checklists-id-field',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: TrelloIDSchema,
          field: Type.Union([Type.Literal('name'), Type.Literal('pos')]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          value: Type.Union([
            Type.Union([
              Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
            TrelloIDSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/board',
    describeRoute({
      tags: [],
      summary: 'Get the Board the Checklist is on',
      description: '',
      operationId: 'get-checklists-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('name')], { default: 'all' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/cards',
    describeRoute({
      tags: [],
      summary: 'Get the Card a Checklist is on',
      description: '',
      operationId: 'get-checklists-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/checkItems',
    describeRoute({
      tags: [],
      summary: 'Get Checkitems on a Checklist',
      description: '',
      operationId: 'get-checklists-id-checkitems',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'all' }),
          ),
          fields: Type.Optional(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('name'),
              Type.Literal('nameData'),
              Type.Literal('pos'),
              Type.Literal('state'),
              Type.Literal('type'),
              Type.Literal('due'),
              Type.Literal('dueReminder'),
              Type.Literal('idMember'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checklists/:id/checkItems',
    describeRoute({
      tags: [],
      summary: 'Create Checkitem on Checklist',
      description: '',
      operationId: 'post-checklists-id-checkitems',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, maxLength: 16384 }),
          pos: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              { default: 'bottom' },
            ),
          ),
          checked: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          due: Type.Optional(Type.String({ format: 'date' })),
          dueReminder: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          idMember: Type.Optional(TrelloIDSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/checkItems/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Get a Checkitem on a Checklist',
      description: '',
      operationId: 'get-checklists-id-checkitems-idcheckitem',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('name'),
              Type.Literal('nameData'),
              Type.Literal('pos'),
              Type.Literal('state'),
              Type.Literal('type'),
              Type.Literal('due'),
              Type.Literal('dueReminder'),
              Type.Literal('idMember'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:id/checkItems/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Delete Checkitem from Checklist',
      description: 'Remove an item from a checklist',
      operationId: 'delete-checklists-id-checkitems-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
