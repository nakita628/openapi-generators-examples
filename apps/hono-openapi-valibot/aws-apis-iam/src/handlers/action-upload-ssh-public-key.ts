import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'text/xml': { schema: resolver(UploadSSHPublicKeyResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '482': {
          description: 'InvalidPublicKeyException',
          content: { 'text/xml': { schema: resolver(InvalidPublicKeyExceptionSchema) } },
        },
        '483': {
          description: 'DuplicateSSHPublicKeyException',
          content: { 'text/xml': { schema: resolver(DuplicateSSHPublicKeyExceptionSchema) } },
        },
        '484': {
          description: 'UnrecognizedPublicKeyEncodingException',
          content: {
            'text/xml': { schema: resolver(UnrecognizedPublicKeyEncodingExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        UserName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        SSHPublicKeyBody: v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(16384),
        ),
        Action: v.literal('UploadSSHPublicKey'),
        Version: v.literal('2010-05-08'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'text/xml': { schema: resolver(UploadSSHPublicKeyResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '482': {
          description: 'InvalidPublicKeyException',
          content: { 'text/xml': { schema: resolver(InvalidPublicKeyExceptionSchema) } },
        },
        '483': {
          description: 'DuplicateSSHPublicKeyException',
          content: { 'text/xml': { schema: resolver(DuplicateSSHPublicKeyExceptionSchema) } },
        },
        '484': {
          description: 'UnrecognizedPublicKeyEncodingException',
          content: {
            'text/xml': { schema: resolver(UnrecognizedPublicKeyEncodingExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('UploadSSHPublicKey'), Version: v.literal('2010-05-08') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
