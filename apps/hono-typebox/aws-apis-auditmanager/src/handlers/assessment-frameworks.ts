import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  CreateAssessmentFrameworkControlSetSchema,
  UpdateAssessmentFrameworkControlSetSchema,
} from '../components'

export const assessmentFrameworksHandler = new Hono()
  .post(
    '/assessmentFrameworks',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '^[^\\\\]*$',
          minLength: 1,
          maxLength: 300,
          description: ' The name of the new custom framework. ',
        }),
        description: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            minLength: 1,
            maxLength: 1000,
            description: ' An optional description for the new custom framework. ',
          }),
        ),
        complianceType: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 100,
            description:
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          }),
        ),
        controlSets: Type.Array(CreateAssessmentFrameworkControlSetSchema, {
          minItems: 1,
          description: ' The control sets that are associated with the framework. ',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description: ' The tags that are associated with the framework. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assessmentFrameworks/:frameworkId',
    tbValidator(
      'param',
      Type.Object({
        frameworkId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assessmentFrameworks/:frameworkId',
    tbValidator(
      'param',
      Type.Object({
        frameworkId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '^[^\\\\]*$',
          minLength: 1,
          maxLength: 300,
          description: ' The name of the framework to be updated. ',
        }),
        description: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            minLength: 1,
            maxLength: 1000,
            description: ' The description of the updated framework. ',
          }),
        ),
        complianceType: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 100,
            description:
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          }),
        ),
        controlSets: Type.Array(UpdateAssessmentFrameworkControlSetSchema, {
          minItems: 1,
          description: ' The control sets that are associated with the framework. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/assessmentFrameworks/:frameworkId',
    tbValidator(
      'param',
      Type.Object({
        frameworkId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assessmentFrameworks/:frameworkId/shareRequests',
    tbValidator(
      'param',
      Type.Object({
        frameworkId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        destinationAccount: Type.String({
          pattern: '^[0-9]{12}$',
          minLength: 12,
          maxLength: 12,
          description: ' The Amazon Web Services account of the recipient. ',
        }),
        destinationRegion: Type.String({
          pattern: '^[a-z]{2}-[a-z]+-[0-9]{1}$',
          description: ' The Amazon Web Services Region of the recipient. ',
        }),
        comment: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 500,
            description: ' An optional comment from the sender about the share request. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
