import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  LimitExceededExceptionSchema,
  ListOfStringSchema,
  ListOfVpcLinkSchema,
  MapOfStringToStringSchema,
  NotFoundExceptionSchema,
  OpSchema,
  PatchOperationSchema,
  StringSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  VpcLinkSchema,
  VpcLinkStatusSchema,
  VpcLinksSchema,
} from '../../components/schemas'
import { VpclinksModel } from './model'

export const vpclinks = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfString: ListOfStringSchema,
    ListOfVpcLink: ListOfVpcLinkSchema,
    MapOfStringToString: MapOfStringToStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Op: OpSchema,
    PatchOperation: PatchOperationSchema,
    String: StringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    VpcLink: VpcLinkSchema,
    VpcLinkStatus: VpcLinkStatusSchema,
    VpcLinks: VpcLinksSchema,
  })
  .get('/vpclinks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VpclinksModel.GetVpcLinksQuery,
    headers: VpclinksModel.GetVpcLinksHeaders,
    response: {
      200: 'VpcLinks',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: "Gets the VpcLinks collection under the caller's account in a selected region.",
      operationId: 'GetVpcLinks',
    },
  })
  .post('/vpclinks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VpclinksModel.CreateVpcLinkHeaders,
    body: VpclinksModel.CreateVpcLinkBody,
    response: {
      202: 'VpcLink',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services.",
      operationId: 'CreateVpcLink',
    },
  })
  .get('/vpclinks/:vpclink_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VpclinksModel.GetVpcLinkParams,
    headers: VpclinksModel.GetVpcLinkHeaders,
    response: {
      200: 'VpcLink',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: "Gets a specified VPC link under the caller's account in a region.",
      operationId: 'GetVpcLink',
    },
  })
  .delete('/vpclinks/:vpclink_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VpclinksModel.DeleteVpcLinkParams,
    headers: VpclinksModel.DeleteVpcLinkHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Deletes an existing VpcLink of a specified identifier.',
      operationId: 'DeleteVpcLink',
    },
  })
  .patch('/vpclinks/:vpclink_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VpclinksModel.UpdateVpcLinkParams,
    headers: VpclinksModel.UpdateVpcLinkHeaders,
    body: VpclinksModel.UpdateVpcLinkBody,
    response: {
      200: 'VpcLink',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates an existing VpcLink of a specified identifier.',
      operationId: 'UpdateVpcLink',
    },
  })
