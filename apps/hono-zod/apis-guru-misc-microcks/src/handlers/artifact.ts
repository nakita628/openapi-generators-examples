import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ArtifactUploadSchema } from '../components'

export const artifactHandler = new Hono().post(
  '/artifact/upload',
  sValidator('query', z.object({ mainArtifact: z.stringbool() })),
  sValidator('form', ArtifactUploadSchema),
  (c) => { throw new Error('Not implemented') },
)
