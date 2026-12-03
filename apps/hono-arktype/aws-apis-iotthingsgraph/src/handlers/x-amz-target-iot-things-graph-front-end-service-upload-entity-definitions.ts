import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UploadEntityDefinitionsRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'IotThingsGraphFrontEndService.UploadEntityDefinitions'",
      }),
    ),
    sValidator('json', UploadEntityDefinitionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
