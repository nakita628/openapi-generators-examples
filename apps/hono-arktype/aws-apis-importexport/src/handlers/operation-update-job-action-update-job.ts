import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const operationUpdateJobActionUpdateJobHandler = new Hono()
  .get(
    '/#Operation=UpdateJob&Action=UpdateJob',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'UpdateJob'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        JobId: type('string').describe('A unique identifier which refers to a particular job.'),
        Manifest: type('string').describe('The UTF-8 encoded text of the manifest file.'),
        JobType: type("'Import' | 'Export'").describe(
          'Specifies whether the job to initiate is an import or export job.',
        ),
        ValidateOnly: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Validate the manifest and parameter values in the request but do not actually create a job.',
          ),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: "'UpdateJob'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=UpdateJob&Action=UpdateJob',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'UpdateJob'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        Operation: "'UpdateJob'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
