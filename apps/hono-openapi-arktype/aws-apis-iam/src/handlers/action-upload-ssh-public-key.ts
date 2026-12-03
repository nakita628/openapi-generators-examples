import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        UserName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        SSHPublicKeyBody: type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        Action: "'UploadSSHPublicKey'",
        Version: "'2010-05-08'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
    validator('query', type({ Action: "'UploadSSHPublicKey'", Version: "'2010-05-08'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
