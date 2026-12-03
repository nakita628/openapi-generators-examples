import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ArtifactUploadSchema } from '../components'

export const artifactHandler = new Hono().post(
  '/artifact/upload',
  sValidator(
    'query',
    type({
      mainArtifact: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  sValidator('form', ArtifactUploadSchema),
  (c) => { throw new Error('Not implemented') },
)
