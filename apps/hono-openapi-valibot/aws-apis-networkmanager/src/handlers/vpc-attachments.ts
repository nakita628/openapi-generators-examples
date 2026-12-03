import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  TagSchema,
  SubnetArnSchema,
  CreateVpcAttachmentResponseSchema,
  BooleanSchema,
  GetVpcAttachmentResponseSchema,
  UpdateVpcAttachmentResponseSchema,
} from '../components'

export const vpcAttachmentsHandler = new Hono()
  .post(
    '/vpc-attachments',
    describeRoute({
      operationId: 'CreateVpcAttachment',
      description: 'Creates a VPC attachment on an edge location of a core network.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateVpcAttachmentResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      v.object({
        CoreNetworkId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          v.description('The ID of a core network for the VPC attachment.'),
        ),
        VpcArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/),
            v.minCodePoints(0),
            v.maxCodePoints(500),
          ),
          v.description('The ARN of the VPC.'),
        ),
        SubnetArns: v.pipe(
          v.array(SubnetArnSchema),
          v.description('The subnet ARN of the VPC attachment.'),
        ),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Ipv6Support: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Indicates whether IPv6 is supported.')),
                ]),
                ApplianceModeSupport: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the VPC options.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('The key-value tags associated with the request.'),
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The client token associated with the request.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vpc-attachments/:attachmentId',
    describeRoute({
      operationId: 'GetVpcAttachment',
      description: 'Returns information about a VPC attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetVpcAttachmentResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        attachmentId: v.pipe(
          v.string(),
          v.regex(/^attachment-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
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
  .patch(
    '/vpc-attachments/:attachmentId',
    describeRoute({
      operationId: 'UpdateVpcAttachment',
      description: 'Updates a VPC attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateVpcAttachmentResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        attachmentId: v.pipe(
          v.string(),
          v.regex(/^attachment-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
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
    validator(
      'json',
      v.partial(
        v.object({
          AddSubnetArns: v.pipe(
            v.array(SubnetArnSchema),
            v.description('Adds a subnet ARN to the VPC attachment.'),
          ),
          RemoveSubnetArns: v.pipe(
            v.array(SubnetArnSchema),
            v.description('Removes a subnet ARN from the attachment.'),
          ),
          Options: v.pipe(
            v.partial(
              v.object({
                Ipv6Support: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Indicates whether IPv6 is supported.')),
                ]),
                ApplianceModeSupport: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the VPC options.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
