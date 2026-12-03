import { t } from 'elysia'

export const SearchBodyRequestBodySchema = t.Object(
  {
    Address: t.Optional(
      t.Object({ addressLine1: t.Optional(t.String()), addressLine2: t.Optional(t.String()) }),
    ),
    Age: t.Optional(t.Number()),
    Dob: t.Optional(t.String()),
    Email: t.Optional(t.String()),
    FirstName: t.Optional(t.String()),
    LastName: t.Optional(t.String()),
    MiddleName: t.Optional(t.String()),
    PhoneNumber: t.Optional(t.String()),
  },
  {
    example: {
      Address: { addressLine1: '', addressLine2: '' },
      Age: 0,
      Dob: '',
      Email: '',
      FirstName: '',
      LastName: '',
      MiddleName: '',
      PhoneNumber: '',
    },
  },
)
