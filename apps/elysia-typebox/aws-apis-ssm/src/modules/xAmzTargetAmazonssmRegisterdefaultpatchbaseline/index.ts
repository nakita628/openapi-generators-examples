import { Elysia } from 'elysia'
import {
  BaselineIdSchema,
  DoesNotExistExceptionSchema,
  InternalServerErrorSchema,
  InvalidResourceIdSchema,
  RegisterDefaultPatchBaselineRequestSchema,
  RegisterDefaultPatchBaselineResultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmRegisterdefaultpatchbaselineModel } from './model'

export const xAmzTargetAmazonssmRegisterdefaultpatchbaseline = new Elysia()
  .model({
    BaselineId: BaselineIdSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidResourceId: InvalidResourceIdSchema,
    RegisterDefaultPatchBaselineRequest: RegisterDefaultPatchBaselineRequestSchema,
    RegisterDefaultPatchBaselineResult: RegisterDefaultPatchBaselineResultSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonssmRegisterdefaultpatchbaselineModel.RegisterDefaultPatchBaselineHeaders,
    body: 'RegisterDefaultPatchBaselineRequest',
    response: {
      200: 'RegisterDefaultPatchBaselineResult',
      480: 'InvalidResourceId',
      481: 'DoesNotExistException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Defines the default patch baseline for the relevant operating system.</p> <p>To reset the Amazon Web Services-predefined patch baseline as the default, specify the full patch baseline Amazon Resource Name (ARN) as the baseline ID value. For example, for CentOS, specify <code>arn:aws:ssm:us-east-2:733109147000:patchbaseline/pb-0574b43a65ea646ed</code> instead of <code>pb-0574b43a65ea646ed</code>.</p>',
      operationId: 'RegisterDefaultPatchBaseline',
    },
  })
