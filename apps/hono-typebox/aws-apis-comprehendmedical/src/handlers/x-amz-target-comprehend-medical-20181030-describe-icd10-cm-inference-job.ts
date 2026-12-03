import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeICD10CMInferenceJobRequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030DescribeIcd10CmInferenceJobHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob',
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
        'x-amz-target': Type.Literal('ComprehendMedical_20181030.DescribeICD10CMInferenceJob'),
      }),
    ),
    tbValidator('json', DescribeICD10CMInferenceJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
