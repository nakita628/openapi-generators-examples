import { t } from 'elysia'

export const GroupsSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'The kind of insert resource this is.' })),
    responseCode: t.Optional(t.String({ description: 'The status of the insert request.' })),
  },
  { description: 'JSON response template for groups migration API.' },
)
