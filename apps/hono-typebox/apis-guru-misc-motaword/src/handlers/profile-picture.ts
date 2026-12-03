import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProfilePictureUploadSchema } from '../components'

export const profilePictureHandler = new Hono().post(
  '/profile-picture',
  tbValidator('json', ProfilePictureUploadSchema),
  tbValidator('form', ProfilePictureUploadSchema),
  (c) => { throw new Error('Not implemented') },
)
