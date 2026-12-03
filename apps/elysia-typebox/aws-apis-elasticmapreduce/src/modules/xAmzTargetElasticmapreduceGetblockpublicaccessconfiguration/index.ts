import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  BlockPublicAccessConfigurationSchema,
  BlockPublicAccessConfigurationMetadataSchema,
  BooleanSchema,
  DateSchema,
  GetBlockPublicAccessConfigurationInputSchema,
  GetBlockPublicAccessConfigurationOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  PortSchema,
  PortRangeSchema,
  PortRangesSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceGetblockpublicaccessconfigurationModel } from './model'

export const xAmzTargetElasticmapreduceGetblockpublicaccessconfiguration = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    BlockPublicAccessConfiguration: BlockPublicAccessConfigurationSchema,
    BlockPublicAccessConfigurationMetadata: BlockPublicAccessConfigurationMetadataSchema,
    Boolean: BooleanSchema,
    Date: DateSchema,
    GetBlockPublicAccessConfigurationInput: GetBlockPublicAccessConfigurationInputSchema,
    GetBlockPublicAccessConfigurationOutput: GetBlockPublicAccessConfigurationOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Port: PortSchema,
    PortRange: PortRangeSchema,
    PortRanges: PortRangesSchema,
  })
  .post(
    '/#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetElasticmapreduceGetblockpublicaccessconfigurationModel.GetBlockPublicAccessConfigurationHeaders,
      body: 'GetBlockPublicAccessConfigurationInput',
      response: {
        200: 'GetBlockPublicAccessConfigurationOutput',
        480: 'InternalServerException',
        481: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          'Returns the Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/configure-block-public-access.html">Configure Block Public Access for Amazon EMR</a> in the <i>Amazon EMR Management Guide</i>.',
        operationId: 'GetBlockPublicAccessConfiguration',
      },
    },
  )
