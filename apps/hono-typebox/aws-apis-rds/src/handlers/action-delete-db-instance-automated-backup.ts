import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionDeleteDbInstanceAutomatedBackupHandler = new Hono()
  .get(
    '/#Action=DeleteDBInstanceAutomatedBackup',
    tbValidator(
      'query',
      Type.Object({
        DbiResourceId: Type.Optional(Type.String()),
        DBInstanceAutomatedBackupsArn: Type.Optional(Type.String()),
        Action: Type.Literal('DeleteDBInstanceAutomatedBackup'),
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
    '/#Action=DeleteDBInstanceAutomatedBackup',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DeleteDBInstanceAutomatedBackup'),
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
