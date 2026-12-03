import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApplicationArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/,
    ),
  ),
  v.metadata({ ref: 'ApplicationArn' }),
)

export type ApplicationArn = v.InferOutput<typeof ApplicationArnSchema>

export const AttributeGroupArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+/,
    ),
  ),
  v.metadata({ ref: 'AttributeGroupArn' }),
)

export type AttributeGroupArn = v.InferOutput<typeof AttributeGroupArnSchema>

export const AssociateAttributeGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      applicationArn: v.intersect([
        ApplicationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) of the application that was augmented with attributes.',
          ),
        ),
      ]),
      attributeGroupArn: v.intersect([
        AttributeGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon resource name (ARN) of the attribute group that contains the application's new attributes.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateAttributeGroupResponse' }),
)

export type AssociateAttributeGroupResponse = v.InferOutput<
  typeof AssociateAttributeGroupResponseSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(1600),
  ),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const AssociateResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      applicationArn: v.intersect([
        ApplicationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) of the application that was augmented with attributes.',
          ),
        ),
      ]),
      resourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon resource name (ARN) that specifies the resource.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateResourceResponse' }),
)

export type AssociateResourceResponse = v.InferOutput<typeof AssociateResourceResponseSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ApplicationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z0-9]+/), v.codePoints(26)),
  v.metadata({ ref: 'ApplicationId' }),
)

export type ApplicationId = v.InferOutput<typeof ApplicationIdSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsSchema = v.pipe(v.record(v.string(), TagValueSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const ApplicationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          ApplicationIdSchema,
          v.pipe(v.any(), v.description('The identifier of the application.')),
        ]),
        arn: v.intersect([
          ApplicationArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon resource name (ARN) that specifies the application across services.',
            ),
          ),
        ]),
        name: v.intersect([
          NameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the application. The name must be unique in the region in which you are creating the application.',
            ),
          ),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the application.')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ISO-8601 formatted timestamp of the moment when the application was created.',
            ),
          ),
        ]),
        lastUpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
            ),
          ),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description('Key-value pairs you can use to associate with the application.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents a Amazon Web Services Service Catalog AppRegistry application that is the top-level node in a hierarchy of related cloud resource abstractions.',
    ),
  ),
  v.metadata({ ref: 'Application' }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const CreateApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      application: v.intersect([
        ApplicationSchema,
        v.pipe(v.any(), v.description('Information about the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateApplicationResponse' }),
)

export type CreateApplicationResponse = v.InferOutput<typeof CreateApplicationResponseSchema>

export const AttributeGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'AttributeGroupId' }),
)

export type AttributeGroupId = v.InferOutput<typeof AttributeGroupIdSchema>

export const AttributeGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          AttributeGroupIdSchema,
          v.pipe(
            v.any(),
            v.description('The globally unique attribute group identifier of the attribute group.'),
          ),
        ]),
        arn: v.intersect([
          AttributeGroupArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon resource name (ARN) that specifies the attribute group across services.',
            ),
          ),
        ]),
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the attribute group.')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description('The description of the attribute group that the user provides.'),
          ),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
            ),
          ),
        ]),
        lastUpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
            ),
          ),
        ]),
        tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description('Key-value pairs you can use to associate with the attribute group.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents a Amazon Web Services Service Catalog AppRegistry attribute group that is rich metadata which describes an application and its components.',
    ),
  ),
  v.metadata({ ref: 'AttributeGroup' }),
)

export type AttributeGroup = v.InferOutput<typeof AttributeGroupSchema>

export const CreateAttributeGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributeGroup: v.intersect([
        AttributeGroupSchema,
        v.pipe(v.any(), v.description('Information about the attribute group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAttributeGroupResponse' }),
)

export type CreateAttributeGroupResponse = v.InferOutput<typeof CreateAttributeGroupResponseSchema>

export const ApplicationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          ApplicationIdSchema,
          v.pipe(v.any(), v.description('The identifier of the application.')),
        ]),
        arn: v.intersect([
          ApplicationArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon resource name (ARN) that specifies the application across services.',
            ),
          ),
        ]),
        name: v.intersect([
          NameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the application. The name must be unique in the region in which you are creating the application.',
            ),
          ),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the application.')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ISO-8601 formatted timestamp of the moment when the application was created.',
            ),
          ),
        ]),
        lastUpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Summary of a Amazon Web Services Service Catalog AppRegistry application.'),
  ),
  v.metadata({ ref: 'ApplicationSummary' }),
)

export type ApplicationSummary = v.InferOutput<typeof ApplicationSummarySchema>

export const DeleteApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      application: v.intersect([
        ApplicationSummarySchema,
        v.pipe(v.any(), v.description('Information about the deleted application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteApplicationResponse' }),
)

export type DeleteApplicationResponse = v.InferOutput<typeof DeleteApplicationResponseSchema>

export const CreatedBySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!-)([a-z0-9-]+\.)+(aws\.internal|amazonaws\.com(\.cn)?)$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'CreatedBy' }),
)

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const AttributeGroupSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          AttributeGroupIdSchema,
          v.pipe(
            v.any(),
            v.description('The globally unique attribute group identifier of the attribute group.'),
          ),
        ]),
        arn: v.intersect([
          AttributeGroupArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon resource name (ARN) that specifies the attribute group across services.',
            ),
          ),
        ]),
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the attribute group.')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description('The description of the attribute group that the user provides.'),
          ),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
            ),
          ),
        ]),
        lastUpdateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
            ),
          ),
        ]),
        createdBy: v.intersect([
          CreatedBySchema,
          v.pipe(v.any(), v.description('The service principal that created the attribute group.')),
        ]),
      }),
    ),
    v.description('Summary of a Amazon Web Services Service Catalog AppRegistry attribute group.'),
  ),
  v.metadata({ ref: 'AttributeGroupSummary' }),
)

export type AttributeGroupSummary = v.InferOutput<typeof AttributeGroupSummarySchema>

export const DeleteAttributeGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributeGroup: v.intersect([
        AttributeGroupSummarySchema,
        v.pipe(v.any(), v.description('Information about the deleted attribute group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteAttributeGroupResponse' }),
)

export type DeleteAttributeGroupResponse = v.InferOutput<typeof DeleteAttributeGroupResponseSchema>

export const DisassociateAttributeGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      applicationArn: v.intersect([
        ApplicationArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon resource name (ARN) that specifies the application.'),
        ),
      ]),
      attributeGroupArn: v.intersect([
        AttributeGroupArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon resource name (ARN) that specifies the attribute group.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateAttributeGroupResponse' }),
)

export type DisassociateAttributeGroupResponse = v.InferOutput<
  typeof DisassociateAttributeGroupResponseSchema
>

export const DisassociateResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      applicationArn: v.intersect([
        ApplicationArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon resource name (ARN) that specifies the application.'),
        ),
      ]),
      resourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon resource name (ARN) that specifies the resource.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateResourceResponse' }),
)

export type DisassociateResourceResponse = v.InferOutput<typeof DisassociateResourceResponseSchema>

export const AssociationCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'AssociationCount' }),
)

export type AssociationCount = v.InferOutput<typeof AssociationCountSchema>

export const ResourceGroupStateSchema = v.pipe(
  v.picklist([
    'CREATING',
    'CREATE_COMPLETE',
    'CREATE_FAILED',
    'UPDATING',
    'UPDATE_COMPLETE',
    'UPDATE_FAILED',
  ]),
  v.metadata({ ref: 'ResourceGroupState' }),
)

export type ResourceGroupState = v.InferOutput<typeof ResourceGroupStateSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const ResourceGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        state: v.intersect([
          ResourceGroupStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The state of the propagation process for the resource group. The states includes:</p> <p> <code>CREATING </code>if the resource group is in the process of being created.</p> <p> <code>CREATE_COMPLETE</code> if the resource group was created successfully.</p> <p> <code>CREATE_FAILED</code> if the resource group failed to be created.</p> <p> <code>UPDATING</code> if the resource group is in the process of being updated.</p> <p> <code>UPDATE_COMPLETE</code> if the resource group updated successfully.</p> <p> <code>UPDATE_FAILED</code> if the resource group could not update successfully.</p>',
            ),
          ),
        ]),
        arn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon resource name (ARN) of the resource group.')),
        ]),
        errorMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The error message that generates when the propagation process for the resource group fails.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The information about the resource group integration.'),
  ),
  v.metadata({ ref: 'ResourceGroup' }),
)

export type ResourceGroup = v.InferOutput<typeof ResourceGroupSchema>

export const IntegrationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceGroup: v.intersect([
          ResourceGroupSchema,
          v.pipe(v.any(), v.description(' The information about the resource group integration.')),
        ]),
      }),
    ),
    v.description(' The information about the service integration.'),
  ),
  v.metadata({ ref: 'Integrations' }),
)

export type Integrations = v.InferOutput<typeof IntegrationsSchema>

export const GetApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ApplicationIdSchema,
        v.pipe(v.any(), v.description('The identifier of the application.')),
      ]),
      arn: v.intersect([
        ApplicationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the application across services.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the application. The name must be unique in the region in which you are creating the application.',
          ),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment when the application was created.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment when the application was last updated.',
          ),
        ),
      ]),
      associatedResourceCount: v.intersect([
        AssociationCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of top-level resources that were registered as part of this application.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Key-value pairs associated with the application.')),
      ]),
      integrations: v.intersect([
        IntegrationsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The information about the integration of the application with other services, such as Resource Groups. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetApplicationResponse' }),
)

export type GetApplicationResponse = v.InferOutput<typeof GetApplicationResponseSchema>

export const ResourceSpecifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ResourceSpecifier' }),
)

export type ResourceSpecifier = v.InferOutput<typeof ResourceSpecifierSchema>

export const StackArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:aws[-a-z]*:cloudformation:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:stack\/[a-zA-Z][-A-Za-z0-9]{0,127}\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/,
    ),
  ),
  v.metadata({ ref: 'StackArn' }),
)

export type StackArn = v.InferOutput<typeof StackArnSchema>

export const ResourceIntegrationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceGroup: v.intersect([
          ResourceGroupSchema,
          v.pipe(
            v.any(),
            v.description('The information about the integration of Resource Groups.'),
          ),
        ]),
      }),
    ),
    v.description('The service integration information about the resource.'),
  ),
  v.metadata({ ref: 'ResourceIntegrations' }),
)

export type ResourceIntegrations = v.InferOutput<typeof ResourceIntegrationsSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ResourceSpecifierSchema,
          v.pipe(v.any(), v.description('The name of the resource.')),
        ]),
        arn: v.intersect([
          StackArnSchema,
          v.pipe(v.any(), v.description('The Amazon resource name (ARN) of the resource.')),
        ]),
        associationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time the resource was associated with the application.'),
          ),
        ]),
        integrations: v.intersect([
          ResourceIntegrationsSchema,
          v.pipe(
            v.any(),
            v.description('The service integration information about the resource. '),
          ),
        ]),
      }),
    ),
    v.description(' The information about the resource.'),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const GetAssociatedResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      resource: v.intersect([
        ResourceSchema,
        v.pipe(v.any(), v.description('The resource associated with the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAssociatedResourceResponse' }),
)

export type GetAssociatedResourceResponse = v.InferOutput<
  typeof GetAssociatedResourceResponseSchema
>

export const AttributesSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
    v.minCodePoints(1),
    v.maxCodePoints(8000),
  ),
  v.metadata({ ref: 'Attributes' }),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const GetAttributeGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        AttributeGroupIdSchema,
        v.pipe(v.any(), v.description('The identifier of the attribute group.')),
      ]),
      arn: v.intersect([
        AttributeGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the attribute group across services.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the attribute group.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the attribute group that the user provides.'),
        ),
      ]),
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
          ),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Key-value pairs associated with the attribute group.')),
      ]),
      createdBy: v.intersect([
        CreatedBySchema,
        v.pipe(v.any(), v.description('The service principal that created the attribute group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAttributeGroupResponse' }),
)

export type GetAttributeGroupResponse = v.InferOutput<typeof GetAttributeGroupResponseSchema>

export const TagKeyConfigSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!\s+$)[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
    v.minCodePoints(0),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKeyConfig' }),
)

export type TagKeyConfig = v.InferOutput<typeof TagKeyConfigSchema>

export const TagQueryConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tagKey: v.intersect([
          TagKeyConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Condition in the IAM policy that associates resources to an application. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' The definition of <code>tagQuery</code>. Specifies which resources are associated with an application. ',
    ),
  ),
  v.metadata({ ref: 'TagQueryConfiguration' }),
)

export type TagQueryConfiguration = v.InferOutput<typeof TagQueryConfigurationSchema>

export const AppRegistryConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tagQueryConfiguration: v.intersect([
          TagQueryConfigurationSchema,
          v.pipe(v.any(), v.description(' Includes the definition of a <code>tagQuery</code>. ')),
        ]),
      }),
    ),
    v.description(' Includes all of the AppRegistry settings. '),
  ),
  v.metadata({ ref: 'AppRegistryConfiguration' }),
)

export type AppRegistryConfiguration = v.InferOutput<typeof AppRegistryConfigurationSchema>

export const GetConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      configuration: v.intersect([
        AppRegistryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(' Retrieves <code>TagKey</code> configuration from an account. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConfigurationResponse' }),
)

export type GetConfigurationResponse = v.InferOutput<typeof GetConfigurationResponseSchema>

export const ApplicationSummariesSchema = v.pipe(
  v.array(ApplicationSummarySchema),
  v.metadata({ ref: 'ApplicationSummaries' }),
)

export type ApplicationSummaries = v.InferOutput<typeof ApplicationSummariesSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(2024)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      applications: v.intersect([
        ApplicationSummariesSchema,
        v.pipe(v.any(), v.description('This list of applications.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next page of results after a previous API call. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApplicationsResponse' }),
)

export type ListApplicationsResponse = v.InferOutput<typeof ListApplicationsResponseSchema>

export const AttributeGroupIdsSchema = v.pipe(
  v.array(AttributeGroupIdSchema),
  v.metadata({ ref: 'AttributeGroupIds' }),
)

export type AttributeGroupIds = v.InferOutput<typeof AttributeGroupIdsSchema>

export const ListAssociatedAttributeGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributeGroups: v.intersect([
        AttributeGroupIdsSchema,
        v.pipe(v.any(), v.description('A list of attribute group IDs.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next page of results after a previous API call. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssociatedAttributeGroupsResponse' }),
)

export type ListAssociatedAttributeGroupsResponse = v.InferOutput<
  typeof ListAssociatedAttributeGroupsResponseSchema
>

export const ResourceTypeSchema = v.pipe(
  v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tagValue: v.intersect([
          TagValueSchema,
          v.pipe(v.any(), v.description('The value of the tag.')),
        ]),
      }),
    ),
    v.description(' The details related to the resource. '),
  ),
  v.metadata({ ref: 'ResourceDetails' }),
)

export type ResourceDetails = v.InferOutput<typeof ResourceDetailsSchema>

export const ResourceInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ResourceSpecifierSchema,
          v.pipe(v.any(), v.description('The name of the resource.')),
        ]),
        arn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon resource name (ARN) that specifies the resource across services.',
            ),
          ),
        ]),
        resourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Provides information about the Service Catalog App Registry resource type. ',
            ),
          ),
        ]),
        resourceDetails: v.intersect([
          ResourceDetailsSchema,
          v.pipe(v.any(), v.description(' The details related to the resource. ')),
        ]),
      }),
    ),
    v.description('The information about the resource.'),
  ),
  v.metadata({ ref: 'ResourceInfo' }),
)

export type ResourceInfo = v.InferOutput<typeof ResourceInfoSchema>

export const ResourcesSchema = v.pipe(v.array(ResourceInfoSchema), v.metadata({ ref: 'Resources' }))

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const ListAssociatedResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      resources: v.intersect([
        ResourcesSchema,
        v.pipe(v.any(), v.description('Information about the resources.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next page of results after a previous API call. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssociatedResourcesResponse' }),
)

export type ListAssociatedResourcesResponse = v.InferOutput<
  typeof ListAssociatedResourcesResponseSchema
>

export const AttributeGroupSummariesSchema = v.pipe(
  v.array(AttributeGroupSummarySchema),
  v.metadata({ ref: 'AttributeGroupSummaries' }),
)

export type AttributeGroupSummaries = v.InferOutput<typeof AttributeGroupSummariesSchema>

export const ListAttributeGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributeGroups: v.intersect([
        AttributeGroupSummariesSchema,
        v.pipe(v.any(), v.description('This list of attribute groups.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next page of results after a previous API call. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAttributeGroupsResponse' }),
)

export type ListAttributeGroupsResponse = v.InferOutput<typeof ListAttributeGroupsResponseSchema>

export const AttributeGroupDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          AttributeGroupIdSchema,
          v.pipe(v.any(), v.description('The unique identifier of the attribute group.')),
        ]),
        arn: v.intersect([
          AttributeGroupArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon resource name (ARN) that specifies the attribute group.'),
          ),
        ]),
        name: v.intersect([
          NameSchema,
          v.pipe(
            v.any(),
            v.description(
              "<important> <p> This field is no longer supported. We recommend you don't use the field when using <code>ListAttributeGroupsForApplication</code>. </p> </important> <p> The name of the attribute group. </p>This field is deprecated. We recommend not using the field when using ListAttributeGroupsForApplication.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        createdBy: v.intersect([
          CreatedBySchema,
          v.pipe(v.any(), v.description('The service principal that created the attribute group.')),
        ]),
      }),
    ),
    v.description(' The details related to a specific AttributeGroup. '),
  ),
  v.metadata({ ref: 'AttributeGroupDetails' }),
)

export type AttributeGroupDetails = v.InferOutput<typeof AttributeGroupDetailsSchema>

export const AttributeGroupDetailsListSchema = v.pipe(
  v.array(AttributeGroupDetailsSchema),
  v.metadata({ ref: 'AttributeGroupDetailsList' }),
)

export type AttributeGroupDetailsList = v.InferOutput<typeof AttributeGroupDetailsListSchema>

export const ListAttributeGroupsForApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributeGroupsDetails: v.intersect([
        AttributeGroupDetailsListSchema,
        v.pipe(v.any(), v.description(' The details related to a specific attribute group. ')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next page of results after a previous API call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAttributeGroupsForApplicationResponse' }),
)

export type ListAttributeGroupsForApplicationResponse = v.InferOutput<
  typeof ListAttributeGroupsForApplicationResponseSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('The tags on the resource.'))]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const SyncActionSchema = v.pipe(
  v.picklist(['START_SYNC', 'NO_ACTION']),
  v.metadata({ ref: 'SyncAction' }),
)

export type SyncAction = v.InferOutput<typeof SyncActionSchema>

export const SyncResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      applicationArn: v.intersect([
        ApplicationArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon resource name (ARN) that specifies the application.'),
        ),
      ]),
      resourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon resource name (ARN) that specifies the resource.'),
        ),
      ]),
      actionTaken: v.intersect([
        SyncActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The results of the output if an application is associated with an ARN value, which could be <code>syncStarted</code> or None.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SyncResourceResponse' }),
)

export type SyncResourceResponse = v.InferOutput<typeof SyncResourceResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z+-=._:\/]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      application: v.intersect([
        ApplicationSchema,
        v.pipe(v.any(), v.description('The updated information of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateApplicationResponse' }),
)

export type UpdateApplicationResponse = v.InferOutput<typeof UpdateApplicationResponseSchema>

export const UpdateAttributeGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributeGroup: v.intersect([
        AttributeGroupSchema,
        v.pipe(v.any(), v.description('The updated information of the attribute group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAttributeGroupResponse' }),
)

export type UpdateAttributeGroupResponse = v.InferOutput<typeof UpdateAttributeGroupResponseSchema>

export const ApplicationSpecifierSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'ApplicationSpecifier' }),
)

export type ApplicationSpecifier = v.InferOutput<typeof ApplicationSpecifierSchema>

export const AttributeGroupSpecifierSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(512),
  ),
  v.metadata({ ref: 'AttributeGroupSpecifier' }),
)

export type AttributeGroupSpecifier = v.InferOutput<typeof AttributeGroupSpecifierSchema>

export const AssociateAttributeGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateAttributeGroupRequest' }),
)

export type AssociateAttributeGroupRequest = v.InferOutput<
  typeof AssociateAttributeGroupRequestSchema
>

export const AssociateResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateResourceRequest' }),
)

export type AssociateResourceRequest = v.InferOutput<typeof AssociateResourceRequestSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const CreateApplicationRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application. The name must be unique in the region in which you are creating the application.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs you can use to associate with the application.'),
        ),
      ]),
    ),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateApplicationRequest' }),
)

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const CreateAttributeGroupRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the attribute group.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the attribute group that the user provides.'),
        ),
      ]),
    ),
    attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs you can use to associate with the attribute group.'),
        ),
      ]),
    ),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateAttributeGroupRequest' }),
)

export type CreateAttributeGroupRequest = v.InferOutput<typeof CreateAttributeGroupRequestSchema>

export const DeleteApplicationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationRequest' }),
)

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DeleteAttributeGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAttributeGroupRequest' }),
)

export type DeleteAttributeGroupRequest = v.InferOutput<typeof DeleteAttributeGroupRequestSchema>

export const DisassociateAttributeGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateAttributeGroupRequest' }),
)

export type DisassociateAttributeGroupRequest = v.InferOutput<
  typeof DisassociateAttributeGroupRequestSchema
>

export const DisassociateResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateResourceRequest' }),
)

export type DisassociateResourceRequest = v.InferOutput<typeof DisassociateResourceRequestSchema>

export const GetApplicationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetApplicationRequest' }),
)

export type GetApplicationRequest = v.InferOutput<typeof GetApplicationRequestSchema>

export const GetAssociatedResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAssociatedResourceRequest' }),
)

export type GetAssociatedResourceRequest = v.InferOutput<typeof GetAssociatedResourceRequestSchema>

export const GetAttributeGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAttributeGroupRequest' }),
)

export type GetAttributeGroupRequest = v.InferOutput<typeof GetAttributeGroupRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListApplicationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListApplicationsRequest' }),
)

export type ListApplicationsRequest = v.InferOutput<typeof ListApplicationsRequestSchema>

export const ListAssociatedAttributeGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAssociatedAttributeGroupsRequest' }),
)

export type ListAssociatedAttributeGroupsRequest = v.InferOutput<
  typeof ListAssociatedAttributeGroupsRequestSchema
>

export const ListAssociatedResourcesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAssociatedResourcesRequest' }),
)

export type ListAssociatedResourcesRequest = v.InferOutput<
  typeof ListAssociatedResourcesRequestSchema
>

export const ListAttributeGroupsForApplicationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAttributeGroupsForApplicationRequest' }),
)

export type ListAttributeGroupsForApplicationRequest = v.InferOutput<
  typeof ListAttributeGroupsForApplicationRequestSchema
>

export const ListAttributeGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAttributeGroupsRequest' }),
)

export type ListAttributeGroupsRequest = v.InferOutput<typeof ListAttributeGroupsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutConfigurationRequestSchema = v.pipe(
  v.object({
    configuration: v.intersect([
      AppRegistryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(' Associates a <code>TagKey</code> configuration to an account. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutConfigurationRequest' }),
)

export type PutConfigurationRequest = v.InferOutput<typeof PutConfigurationRequestSchema>

export const SyncResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'SyncResourceRequest' }),
)

export type SyncResourceRequest = v.InferOutput<typeof SyncResourceRequestSchema>

export const TagKeysSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TagKeys' }),
)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The new or modified tags for the resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.Name update for application is deprecated.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The new description of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateApplicationRequest' }),
)

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const UpdateAttributeGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.Name update for attribute group is deprecated.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the attribute group that the user provides.'),
        ),
      ]),
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAttributeGroupRequest' }),
)

export type UpdateAttributeGroupRequest = v.InferOutput<typeof UpdateAttributeGroupRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
