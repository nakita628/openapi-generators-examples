import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema } from '../components'

export const actionCreateBlueGreenDeploymentHandler = new Hono()
  .get(
    '/#Action=CreateBlueGreenDeployment',
    tbValidator(
      'query',
      Type.Object({
        BlueGreenDeploymentName: Type.String({
          pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
          minLength: 1,
          maxLength: 60,
        }),
        Source: Type.String({
          pattern: '^arn:[A-Za-z][0-9A-Za-z-:._]*',
          minLength: 1,
          maxLength: 2048,
        }),
        TargetEngineVersion: Type.Optional(
          Type.String({ pattern: '[0-9A-Za-z-_.]+', minLength: 1, maxLength: 64 }),
        ),
        TargetDBParameterGroupName: Type.Optional(
          Type.String({
            pattern:
              '[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]',
            minLength: 1,
            maxLength: 255,
          }),
        ),
        TargetDBClusterParameterGroupName: Type.Optional(
          Type.String({
            pattern:
              '[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]',
            minLength: 1,
            maxLength: 255,
          }),
        ),
        Tags: Type.Optional(
          Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          }),
        ),
        Action: Type.Literal('CreateBlueGreenDeployment'),
        Version: Type.Literal('2014-10-31'),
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
    '/#Action=CreateBlueGreenDeployment',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateBlueGreenDeployment'),
        Version: Type.Literal('2014-10-31'),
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
