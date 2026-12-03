import { Elysia, t } from 'elysia'
import {
  AliasIdOrArnSchema,
  DeleteAliasInputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  TaggingFailedExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletealiasModel } from './model'

export const xAmzTargetGameliftDeletealias = new Elysia()
  .model({
    AliasIdOrArn: AliasIdOrArnSchema,
    DeleteAliasInput: DeleteAliasInputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TaggingFailedException: TaggingFailedExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteAlias', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeletealiasModel.DeleteAliasHeaders,
    body: 'DeleteAliasInput',
    response: {
      200: t.Void(),
      480: 'UnauthorizedException',
      481: 'NotFoundException',
      482: 'InvalidRequestException',
      483: 'TaggingFailedException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an alias. This operation removes all record of the alias. Game clients attempting to access a server process using the deleted alias receive an error. To delete an alias, specify the alias ID to be deleted.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DeleteAlias',
    },
  })
