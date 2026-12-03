import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ProfilePictureUploadSchema } from '../components'

export const profilePictureHandler = new Hono().post(
  '/profile-picture',
  sValidator('json', ProfilePictureUploadSchema),
  sValidator('form', ProfilePictureUploadSchema),
  (c) => { throw new Error('Not implemented') },
)
