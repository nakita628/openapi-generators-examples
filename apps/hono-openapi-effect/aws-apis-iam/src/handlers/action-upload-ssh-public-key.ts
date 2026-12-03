import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  UnrecognizedPublicKeyEncodingExceptionSchema,
  UploadSSHPublicKeyResponseSchema,
  InvalidPublicKeyExceptionSchema,
  DuplicateSSHPublicKeyExceptionSchema,
} from '../components'

export const actionUploadSshPublicKeyHandler = new Hono()
  .get(
    '/#Action=UploadSSHPublicKey',
    describeRoute({
      operationId: 'GET_UploadSSHPublicKey',
      description:
        '<p>Uploads an SSH public key and associates it with the specified IAM user.</p> <p>The SSH public key uploaded by this operation can be used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UploadSSHPublicKeyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidPublicKeyException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidPublicKeyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'DuplicateSSHPublicKeyException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateSSHPublicKeyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnrecognizedPublicKeyEncodingException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnrecognizedPublicKeyEncodingExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          SSHPublicKeyBody: Schema.String.check(
            Schema.isPattern(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16384, {
              expected: 'a string of at most 16384 characters',
            }),
          ),
          Action: Schema.Literal('UploadSSHPublicKey'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UploadSSHPublicKey',
    describeRoute({
      operationId: 'POST_UploadSSHPublicKey',
      description:
        '<p>Uploads an SSH public key and associates it with the specified IAM user.</p> <p>The SSH public key uploaded by this operation can be used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UploadSSHPublicKeyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidPublicKeyException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidPublicKeyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'DuplicateSSHPublicKeyException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateSSHPublicKeyExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnrecognizedPublicKeyEncodingException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnrecognizedPublicKeyEncodingExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UploadSSHPublicKey'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
