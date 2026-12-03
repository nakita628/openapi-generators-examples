import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const AddCommentRequestSchema = Type.Object(
  { text: Type.String() },
  { ref: 'AddCommentRequest', examples: [{ text: 'escreva seu comentário' }] },
)

export type AddCommentRequest = Static<typeof AddCommentRequestSchema>

export const AssigneeSchema = Type.Object(
  {
    email: Type.String(),
    id: Type.Union([Type.String(), Type.Null()]),
    name: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'Assignee', examples: [{ email: 'frederico.santos@vtex.com.br', id: null, name: null }] },
)

export type Assignee = Static<typeof AssigneeSchema>

export const EditTaskRequestSchema = Type.Object(
  { status: Type.String() },
  { ref: 'EditTaskRequest', examples: [{ status: 'InProgress' }] },
)

export type EditTaskRequest = Static<typeof EditTaskRequestSchema>

export const FollowerSchema = Type.Object(
  {
    email: Type.String(),
    id: Type.Union([Type.String(), Type.Null()]),
    name: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'Follower', examples: [{ email: 'alan.dantas@vtex.com.br', id: null, name: null }] },
)

export type Follower = Static<typeof FollowerSchema>

export const NewNoteRequestSchema = Type.Object(
  {
    description: Type.String(),
    domain: Type.String(),
    target: Type.Object(
      {
        id: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        url: Type.Optional(Type.String()),
      },
      { description: 'Target.' },
    ),
  },
  { ref: 'NewNoteRequest' },
)

export type NewNoteRequest = Static<typeof NewNoteRequestSchema>

export const TargetSchema = Type.Object(
  { id: Type.String(), type: Type.String(), url: Type.String() },
  {
    ref: 'Target',
    examples: [
      {
        id: 'v964735bdev-01',
        type: 'order',
        url: 'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
      },
    ],
  },
)

export type Target = Static<typeof TargetSchema>

export const NewTaskRequestSchema = Type.Object(
  {
    assignee: AssigneeSchema,
    context: Type.String(),
    description: Type.String(),
    domain: Type.String(),
    dueDate: Type.String(),
    followers: Type.Array(FollowerSchema, { description: '' }),
    name: Type.String(),
    parentTaskId: Type.Union([Type.String(), Type.Null()]),
    priority: Type.String(),
    surrogateKey: Type.String(),
    target: Type.Array(TargetSchema, { description: '' }),
  },
  {
    ref: 'NewTaskRequest',
    examples: [
      {
        assignee: { email: 'frederico.santos@vtex.com.br', id: null, name: null },
        context: 'Marketplace',
        description: 'Ajudar na doc API para lancar no postman',
        domain: 'oms',
        dueDate: '2016-03-01',
        followers: [{ email: 'alan.dantas@vtex.com.br', id: null, name: null }],
        name: 'pricing',
        parentTaskId: null,
        priority: 'Critical',
        surrogateKey: '505224-0',
        target: [
          {
            id: '633730670642-01',
            type: 'order',
            url: 'https://recorrenciaqa.vtexcommercebeta.com.br/admin/checkout/orders/633730670642-01',
          },
        ],
      },
    ],
  },
)

export type NewTaskRequest = Static<typeof NewTaskRequestSchema>

export const ReasonParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['data-validation'] })),
)

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
