import { Elysia } from 'elysia'
import {
  BlockPublicAccessConfigurationSchema,
  BooleanSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  PortSchema,
  PortRangeSchema,
  PortRangesSchema,
  PutBlockPublicAccessConfigurationInputSchema,
  PutBlockPublicAccessConfigurationOutputSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreducePutblockpublicaccessconfigurationModel } from './model'

export const xAmzTargetElasticmapreducePutblockpublicaccessconfiguration = new Elysia()
  .model({
    BlockPublicAccessConfiguration: BlockPublicAccessConfigurationSchema,
    Boolean: BooleanSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Port: PortSchema,
    PortRange: PortRangeSchema,
    PortRanges: PortRangesSchema,
    PutBlockPublicAccessConfigurationInput: PutBlockPublicAccessConfigurationInputSchema,
    PutBlockPublicAccessConfigurationOutput: PutBlockPublicAccessConfigurationOutputSchema,
  })
  .post(
    '/#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetElasticmapreducePutblockpublicaccessconfigurationModel.PutBlockPublicAccessConfigurationHeaders,
      body: 'PutBlockPublicAccessConfigurationInput',
      response: {
        200: 'PutBlockPublicAccessConfigurationOutput',
        480: 'InternalServerException',
        481: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          'Creates or updates an Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/configure-block-public-access.html">Configure Block Public Access for Amazon EMR</a> in the <i>Amazon EMR Management Guide</i>.',
        operationId: 'PutBlockPublicAccessConfiguration',
      },
    },
  )
