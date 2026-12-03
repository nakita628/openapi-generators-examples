import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProfilePictureUploadSchema } from '../components'

export const profilePictureHandler = new Hono().post(
  '/profile-picture',
  sValidator('json', Schema.toStandardSchemaV1(ProfilePictureUploadSchema)),
  sValidator('form', Schema.toStandardSchemaV1(ProfilePictureUploadSchema)),
  (c) => { throw new Error('Not implemented') },
)
