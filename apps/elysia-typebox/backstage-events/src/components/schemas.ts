import { t } from 'elysia'

export const EventSchema = t.Object({
  topic: t.String({ description: 'The topic that the event is published on' }),
  payload: t.Unknown(),
})

export const ErrorSchema = t.Object({
  error: t.Object({ name: t.String(), message: t.String() }),
  request: t.Object({ method: t.String(), url: t.String() }),
  response: t.Object({ statusCode: t.Number() }),
})
