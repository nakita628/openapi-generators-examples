import { t } from 'elysia'
import { EmailSettingsSchema, EreaderDeviceObjectSchema, LibrarySchema } from './schemas'

export const Author404ResponseSchema = t.Void()

export const Email200ResponseSchema = EmailSettingsSchema

export const Ereader200ResponseSchema = t.Object({
  ereaderDevices: t.Optional(t.Array(EreaderDeviceObjectSchema)),
})

export const Library200ResponseSchema = LibrarySchema

export const Library404ResponseSchema = t.Void()

export const Notification404ResponseSchema = t.Void()

export const Notification200ResponseSchema = t.Void()

export const Series404ResponseSchema = t.Void()
