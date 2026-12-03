import { t } from 'elysia'

export const OrderSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  petId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  quantity: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  shipDate: t.Optional(t.Date()),
  status: t.Optional(
    t.UnionEnum(['placed', 'approved', 'delivered'], {
      description: 'Order Status',
      default: undefined,
    }),
  ),
  complete: t.Optional(t.Boolean({ default: false })),
})

export const CategorySchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const UserSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  username: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  email: t.Optional(t.String()),
  password: t.Optional(t.String()),
  phone: t.Optional(t.String()),
  userStatus: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'User Status',
    }),
  ),
})

export const TagSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const PetSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 25,
      default: 40,
      readOnly: true,
    }),
  ),
  category: t.Optional(CategorySchema),
  name: t.String({ example: 'doggie' }),
  photoUrls: t.Array(t.String({ example: 'https://example.com/photo.png' })),
  tags: t.Optional(t.Array(TagSchema)),
  status: t.Optional(
    t.UnionEnum(['available', 'pending', 'sold'], {
      description: 'pet status in the store',
      default: undefined,
    }),
  ),
})

export const ApiResponseSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  type: t.Optional(t.String()),
  message: t.Optional(t.String()),
})
