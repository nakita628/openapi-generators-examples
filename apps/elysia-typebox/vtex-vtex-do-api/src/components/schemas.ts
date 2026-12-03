import { t } from 'elysia'

export const AddCommentRequestSchema = t.Object(
  { text: t.String() },
  { example: { text: 'escreva seu comentário' }, title: 'AddCommentRequest' },
)

export const AssigneeSchema = t.Object(
  { email: t.String(), id: t.Union([t.String(), t.Null()]), name: t.Union([t.String(), t.Null()]) },
  { example: { email: 'frederico.santos@vtex.com.br', id: null, name: null }, title: 'Assignee' },
)

export const EditTaskRequestSchema = t.Object(
  { status: t.String() },
  { example: { status: 'InProgress' }, title: 'EditTaskRequest' },
)

export const FollowerSchema = t.Object(
  { email: t.String(), id: t.Union([t.String(), t.Null()]), name: t.Union([t.String(), t.Null()]) },
  { example: { email: 'alan.dantas@vtex.com.br', id: null, name: null }, title: 'Follower' },
)

export const NewNoteRequestSchema = t.Object({
  description: t.String(),
  domain: t.String(),
  target: t.Object(
    { id: t.Optional(t.String()), type: t.Optional(t.String()), url: t.Optional(t.String()) },
    { description: 'Target.' },
  ),
})

export const TargetSchema = t.Object(
  { id: t.String(), type: t.String(), url: t.String() },
  {
    example: {
      id: 'v964735bdev-01',
      type: 'order',
      url: 'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
    },
    title: 'Target',
  },
)

export const NewTaskRequestSchema = t.Object(
  {
    assignee: AssigneeSchema,
    context: t.String(),
    description: t.String(),
    domain: t.String(),
    dueDate: t.String(),
    followers: t.Array(FollowerSchema, { description: '' }),
    name: t.String(),
    parentTaskId: t.Union([t.String(), t.Null()]),
    priority: t.String(),
    surrogateKey: t.String(),
    target: t.Array(TargetSchema, { description: '' }),
  },
  {
    example: {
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
    title: 'NewTaskRequest',
  },
)
