import { t } from 'elysia'

export const CreateStatusSchema = t.Object({
  id: t.Optional(t.String({ title: 'Id of the bin' })),
  status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Update status (0: Success)' })),
  uri: t.Optional(t.String({ title: 'URI of the bin' })),
})

export const DeleteStatusSchema = t.Object({
  status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Update status (0: Success)' })),
})

export const ErrorSchema = t.Object({
  message: t.Optional(t.String({ title: 'Error message' })),
  status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Status (1: Error)' })),
})

export const UpdateStatusSchema = t.Object({
  data: t.Optional(t.Object({}, { title: 'Data updated' })),
  status: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Update status (0: Success)' })),
})
