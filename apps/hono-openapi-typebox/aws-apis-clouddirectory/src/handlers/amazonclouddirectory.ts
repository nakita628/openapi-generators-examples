import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddFacetToObjectResponseSchema,
  ArnSchema,
  FacetNameSchema,
  AttributeKeyAndValueSchema,
  SelectorObjectReferenceSchema,
  InternalServiceExceptionSchema,
  InvalidArnExceptionSchema,
  RetryableConflictExceptionSchema,
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  DirectoryNotEnabledExceptionSchema,
  ResourceNotFoundExceptionSchema,
  FacetValidationExceptionSchema,
  ApplySchemaResponseSchema,
  SchemaAlreadyExistsExceptionSchema,
  InvalidAttachmentExceptionSchema,
  AttachObjectResponseSchema,
  LinkNameAlreadyInUseExceptionSchema,
  AttachPolicyResponseSchema,
  NotPolicyExceptionSchema,
  AttachToIndexResponseSchema,
  IndexedAttributeMissingExceptionSchema,
  NotIndexExceptionSchema,
  AttachTypedLinkResponseSchema,
  TypedLinkNameSchema,
  AttributeNameAndValueSchema,
  BatchReadResponseSchema,
  BatchReadOperationSchema,
  BatchWriteResponseSchema,
  BatchWriteOperationSchema,
  BatchWriteExceptionSchema,
  CreateDirectoryResponseSchema,
  DirectoryAlreadyExistsExceptionSchema,
  CreateFacetResponseSchema,
  FacetAttributeSchema,
  FacetAlreadyExistsExceptionSchema,
  InvalidRuleExceptionSchema,
  CreateIndexResponseSchema,
  AttributeKeySchema,
  UnsupportedIndexTypeExceptionSchema,
  CreateObjectResponseSchema,
  SchemaFacetSchema,
  CreateSchemaResponseSchema,
  CreateTypedLinkFacetResponseSchema,
  TypedLinkAttributeDefinitionListSchema,
  AttributeNameListSchema,
  DeleteDirectoryResponseSchema,
  DirectoryNotDisabledExceptionSchema,
  DirectoryDeletedExceptionSchema,
  DeleteFacetResponseSchema,
  FacetNotFoundExceptionSchema,
  FacetInUseExceptionSchema,
  DeleteObjectResponseSchema,
  ObjectNotDetachedExceptionSchema,
  DeleteSchemaResponseSchema,
  StillContainsLinksExceptionSchema,
  DeleteTypedLinkFacetResponseSchema,
  DetachFromIndexResponseSchema,
  ObjectAlreadyDetachedExceptionSchema,
  DetachObjectResponseSchema,
  NotNodeExceptionSchema,
  DetachPolicyResponseSchema,
  TypedLinkSchemaAndFacetNameSchema,
  ObjectReferenceSchema,
  AttributeNameAndValueListSchema,
  DisableDirectoryResponseSchema,
  EnableDirectoryResponseSchema,
  GetAppliedSchemaVersionResponseSchema,
  GetDirectoryResponseSchema,
  GetFacetResponseSchema,
  GetLinkAttributesResponseSchema,
  AttributeNameSchema,
  GetObjectAttributesResponseSchema,
  GetObjectInformationResponseSchema,
  GetSchemaAsJsonResponseSchema,
  GetTypedLinkFacetInformationResponseSchema,
  InvalidNextTokenExceptionSchema,
  ListAppliedSchemaArnsResponseSchema,
  ListAttachedIndicesResponseSchema,
  ListDevelopmentSchemaArnsResponseSchema,
  ListDirectoriesResponseSchema,
  ListFacetAttributesResponseSchema,
  ListFacetNamesResponseSchema,
  ListIncomingTypedLinksResponseSchema,
  TypedLinkAttributeRangeSchema,
  ListIndexResponseSchema,
  ObjectAttributeRangeSchema,
  ListManagedSchemaArnsResponseSchema,
  ListObjectAttributesResponseSchema,
  ListObjectChildrenResponseSchema,
  ListObjectParentPathsResponseSchema,
  ListObjectParentsResponseSchema,
  CannotListParentOfRootExceptionSchema,
  ListObjectPoliciesResponseSchema,
  ListOutgoingTypedLinksResponseSchema,
  ListPolicyAttachmentsResponseSchema,
  ListPublishedSchemaArnsResponseSchema,
  ListTagsForResourceResponseSchema,
  InvalidTaggingRequestExceptionSchema,
  ListTypedLinkFacetAttributesResponseSchema,
  ListTypedLinkFacetNamesResponseSchema,
  LookupPolicyResponseSchema,
  PublishSchemaResponseSchema,
  SchemaAlreadyPublishedExceptionSchema,
  PutSchemaFromJsonResponseSchema,
  InvalidSchemaDocExceptionSchema,
  RemoveFacetFromObjectResponseSchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
  TagKeySchema,
  UpdateFacetResponseSchema,
  FacetAttributeUpdateSchema,
  InvalidFacetUpdateExceptionSchema,
  UpdateLinkAttributesResponseSchema,
  LinkAttributeUpdateSchema,
  UpdateObjectAttributesResponseSchema,
  ObjectAttributeUpdateSchema,
  UpdateSchemaResponseSchema,
  UpdateTypedLinkFacetResponseSchema,
  TypedLinkFacetAttributeUpdateSchema,
  UpgradeAppliedSchemaResponseSchema,
  IncompatibleSchemaExceptionSchema,
  UpgradePublishedSchemaResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const amazonclouddirectoryHandler = new Hono()
  .put(
    '/amazonclouddirectory/2017-01-11/object/facets#x-amz-data-partition',
    describeRoute({
      operationId: 'AddFacetToObject',
      description:
        'Adds a new <a>Facet</a> to an object. An object can have more than one facet applied on it.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddFacetToObjectResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          SchemaFacet: Type.Object(
            {
              SchemaArn: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description:
                      'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  }),
                ]),
              ),
              FacetName: Type.Optional(
                Type.Intersect([
                  FacetNameSchema,
                  Type.Any({
                    description:
                      'The name of the facet. If this value is set, SchemaArn must also be set.',
                  }),
                ]),
              ),
            },
            { description: 'A facet.' },
          ),
          ObjectAttributeList: Type.Optional(
            Type.Array(AttributeKeyAndValueSchema, {
              description: 'Attributes on the facet that you are adding to the object.',
            }),
          ),
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/apply#x-amz-data-partition',
    describeRoute({
      operationId: 'ApplySchema',
      description:
        'Copies the input published schema, at the specified version, into the <a>Directory</a> with the same name and version as that of the published schema.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplySchemaResponseSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'SchemaAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SchemaAlreadyExistsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidAttachmentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidAttachmentExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          PublishedSchemaArn: Type.String({
            description:
              'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/attach#x-amz-data-partition',
    describeRoute({
      operationId: 'AttachObject',
      description:
        '<p>Attaches an existing object to another object. An object can be accessed in two ways:</p> <ol> <li> <p>Using the path</p> </li> <li> <p>Using <code>ObjectIdentifier</code> </p> </li> </ol>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachObjectResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'LinkNameAlreadyInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LinkNameAlreadyInUseExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidAttachmentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidAttachmentExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '491': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ParentReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          ChildReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          LinkName: Type.String({
            pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
            minLength: 1,
            maxLength: 64,
            description: 'The link name with which the child object is attached to the parent.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/policy/attach#x-amz-data-partition',
    describeRoute({
      operationId: 'AttachPolicy',
      description:
        'Attaches a policy object to a regular object. An object can have a limited number of attached policies.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachPolicyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'NotPolicyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotPolicyExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          PolicyReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index/attach#x-amz-data-partition',
    describeRoute({
      operationId: 'AttachToIndex',
      description: 'Attaches the specified object to the specified index.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachToIndexResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidAttachmentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidAttachmentExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'LinkNameAlreadyInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LinkNameAlreadyInUseExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'IndexedAttributeMissingException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IndexedAttributeMissingExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'NotIndexException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotIndexExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          IndexReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          TargetReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/attach#x-amz-data-partition',
    describeRoute({
      operationId: 'AttachTypedLink',
      description:
        'Attaches a typed link to a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachTypedLinkResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidAttachmentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidAttachmentExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '490': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          SourceObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          TargetObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          TypedLinkFacet: Type.Object(
            {
              SchemaArn: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                  }),
                ]),
              ),
              TypedLinkName: Type.Optional(
                Type.Intersect([
                  TypedLinkNameSchema,
                  Type.Any({ description: 'The unique name of the typed link facet.' }),
                ]),
              ),
            },
            {
              description:
                'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
            },
          ),
          Attributes: Type.Array(AttributeNameAndValueSchema, {
            description: 'A set of attributes that are associated with the typed link.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/batchread#x-amz-data-partition',
    describeRoute({
      operationId: 'BatchRead',
      description: 'Performs all the read operations in a batch. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchReadResponseSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
          'x-amz-consistency-level': Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Operations: Type.Array(BatchReadOperationSchema, {
            description: 'A list of operations that are part of the batch.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/batchwrite#x-amz-data-partition',
    describeRoute({
      operationId: 'BatchWrite',
      description:
        'Performs all the write operations in a batch. Either all the operations succeed or none.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchWriteResponseSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'BatchWriteException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchWriteExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Operations: Type.Array(BatchWriteOperationSchema, {
            description: 'A list of operations that are part of the batch.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/create#x-amz-data-partition',
    describeRoute({
      operationId: 'CreateDirectory',
      description:
        '<p>Creates a <a>Directory</a> by copying the published schema into the directory. A directory cannot be created without a schema.</p> <p>You can also quickly create a directory using a managed schema, called the <code>QuickStartSchema</code>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_managed.html">Managed Schema</a> in the <i>Amazon Cloud Directory Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDirectoryResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryAlreadyExistsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 64,
            description:
              'The name of the <a>Directory</a>. Should be unique per account, per region.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet/create#x-amz-data-partition',
    describeRoute({
      operationId: 'CreateFacet',
      description:
        'Creates a new <a>Facet</a> in a schema. Facet creation is allowed only in development or applied schemas.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateFacetResponseSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'FacetAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetAlreadyExistsExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidRuleException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRuleExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 64,
            description: 'The name of the <a>Facet</a>, which is unique for a given schema.',
          }),
          Attributes: Type.Optional(
            Type.Array(FacetAttributeSchema, {
              description: 'The attributes that are associated with the <a>Facet</a>.',
            }),
          ),
          ObjectType: Type.Optional(
            Type.Union(
              [
                Type.Literal('NODE'),
                Type.Literal('LEAF_NODE'),
                Type.Literal('POLICY'),
                Type.Literal('INDEX'),
              ],
              {
                description:
                  '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
              },
            ),
          ),
          FacetStyle: Type.Optional(
            Type.Union([Type.Literal('STATIC'), Type.Literal('DYNAMIC')], {
              description:
                'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index#x-amz-data-partition',
    describeRoute({
      operationId: 'CreateIndex',
      description:
        'Creates an index object. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/indexing_search.html">Indexing and search</a> for more information.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateIndexResponseSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'LinkNameAlreadyInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LinkNameAlreadyInUseExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'UnsupportedIndexTypeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedIndexTypeExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          OrderedIndexedAttributeList: Type.Array(AttributeKeySchema, {
            description:
              'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
          }),
          IsUnique: Type.Boolean({
            description:
              'Indicates whether the attribute that is being indexed has unique values or not.',
          }),
          ParentReference: Type.Optional(
            Type.Object(
              {
                Selector: Type.Optional(
                  Type.Intersect([
                    SelectorObjectReferenceSchema,
                    Type.Any({
                      description:
                        '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                    }),
                  ]),
                ),
              },
              { description: 'The reference that identifies an object.' },
            ),
          ),
          LinkName: Type.Optional(
            Type.String({
              pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
              minLength: 1,
              maxLength: 64,
              description: 'The name of the link between the parent object and the index object.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object#x-amz-data-partition',
    describeRoute({
      operationId: 'CreateObject',
      description:
        'Creates an object in a <a>Directory</a>. Additionally attaches the object to a parent, if a parent reference and <code>LinkName</code> is specified. An object is simply a collection of <a>Facet</a> attributes. You can also use this API call to create a policy object, if the facet from which you create the object is a policy facet. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateObjectResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'LinkNameAlreadyInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LinkNameAlreadyInUseExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'UnsupportedIndexTypeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedIndexTypeExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          SchemaFacets: Type.Array(SchemaFacetSchema, {
            description:
              'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
          }),
          ObjectAttributeList: Type.Optional(
            Type.Array(AttributeKeyAndValueSchema, {
              description:
                'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
            }),
          ),
          ParentReference: Type.Optional(
            Type.Object(
              {
                Selector: Type.Optional(
                  Type.Intersect([
                    SelectorObjectReferenceSchema,
                    Type.Any({
                      description:
                        '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                    }),
                  ]),
                ),
              },
              { description: 'The reference that identifies an object.' },
            ),
          ),
          LinkName: Type.Optional(
            Type.String({
              pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
              minLength: 1,
              maxLength: 64,
              description: 'The name of link that is used to attach this object to a parent.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/create',
    describeRoute({
      operationId: 'CreateSchema',
      description:
        '<p>Creates a new schema in a development state. A schema can exist in three phases:</p> <ul> <li> <p> <i>Development:</i> This is a mutable phase of the schema. All new schemas are in the development phase. Once the schema is finalized, it can be published.</p> </li> <li> <p> <i>Published:</i> Published schemas are immutable and have a version associated with them.</p> </li> <li> <p> <i>Applied:</i> Applied schemas are mutable in a way that allows you to add new schema facets. You can also add new, nonrequired attributes to existing schema facets. You can apply only published schemas to directories. </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSchemaResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'SchemaAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SchemaAlreadyExistsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 32,
            description:
              'The name that is associated with the schema. This is unique to each account and in each region.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/create#x-amz-data-partition',
    describeRoute({
      operationId: 'CreateTypedLinkFacet',
      description:
        'Creates a <a>TypedLinkFacet</a>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTypedLinkFacetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'FacetAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetAlreadyExistsExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidRuleException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRuleExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Facet: Type.Object(
            {
              Name: Type.Optional(
                Type.Intersect([
                  TypedLinkNameSchema,
                  Type.Any({ description: 'The unique name of the typed link facet.' }),
                ]),
              ),
              Attributes: Type.Optional(
                Type.Intersect([
                  TypedLinkAttributeDefinitionListSchema,
                  Type.Any({
                    description:
                      'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
                  }),
                ]),
              ),
              IdentityAttributeOrder: Type.Optional(
                Type.Intersect([
                  AttributeNameListSchema,
                  Type.Any({
                    description:
                      'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory#x-amz-data-partition',
    describeRoute({
      operationId: 'DeleteDirectory',
      description:
        'Deletes a directory. Only disabled directories can be deleted. A deleted directory cannot be undone. Exercise extreme caution when deleting directories.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteDirectoryResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DirectoryNotDisabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotDisabledExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryDeletedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryDeletedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet/delete#x-amz-data-partition',
    describeRoute({
      operationId: 'DeleteFacet',
      description:
        'Deletes a given <a>Facet</a>. All attributes and <a>Rule</a>s that are associated with the facet will be deleted. Only development schema facets are allowed deletion.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteFacetResponseSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'FacetNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FacetInUseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FacetInUseExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 64,
            description: 'The name of the facet to delete.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/delete#x-amz-data-partition',
    describeRoute({
      operationId: 'DeleteObject',
      description:
        'Deletes an object and its associated attributes. Only objects with no children and no parents can be deleted. The maximum number of attributes that can be deleted during an object deletion is 30. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteObjectResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ObjectNotDetachedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ObjectNotDetachedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema#x-amz-data-partition',
    describeRoute({
      operationId: 'DeleteSchema',
      description:
        'Deletes a given schema. Schemas in a development and published state can only be deleted. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteSchemaResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'StillContainsLinksException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StillContainsLinksExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/delete#x-amz-data-partition',
    describeRoute({
      operationId: 'DeleteTypedLinkFacet',
      description:
        'Deletes a <a>TypedLinkFacet</a>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteTypedLinkFacetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'FacetNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            description: 'The unique name of the typed link facet.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/index/detach#x-amz-data-partition',
    describeRoute({
      operationId: 'DetachFromIndex',
      description: 'Detaches the specified object from the specified index.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetachFromIndexResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ObjectAlreadyDetachedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ObjectAlreadyDetachedExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'NotIndexException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotIndexExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          IndexReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          TargetReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/detach#x-amz-data-partition',
    describeRoute({
      operationId: 'DetachObject',
      description:
        'Detaches a given object from the parent object. The object that is to be detached from the parent is specified by the link name.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetachObjectResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'NotNodeException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotNodeExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ParentReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          LinkName: Type.String({
            pattern: '[^\\/\\[\\]\\(\\):\\{\\}#@!?\\s\\\\;]+',
            minLength: 1,
            maxLength: 64,
            description: 'The link name associated with the object that needs to be detached.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/policy/detach#x-amz-data-partition',
    describeRoute({
      operationId: 'DetachPolicy',
      description: 'Detaches a policy from an object.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetachPolicyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'NotPolicyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotPolicyExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          PolicyReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/detach#x-amz-data-partition',
    describeRoute({
      operationId: 'DetachTypedLink',
      description:
        'Detaches a typed link from a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TypedLinkSpecifier: Type.Object(
            {
              TypedLinkFacet: Type.Optional(
                Type.Intersect([
                  TypedLinkSchemaAndFacetNameSchema,
                  Type.Any({
                    description:
                      'Identifies the typed link facet that is associated with the typed link.',
                  }),
                ]),
              ),
              SourceObjectReference: Type.Optional(
                Type.Intersect([
                  ObjectReferenceSchema,
                  Type.Any({
                    description: 'Identifies the source object that the typed link will attach to.',
                  }),
                ]),
              ),
              TargetObjectReference: Type.Optional(
                Type.Intersect([
                  ObjectReferenceSchema,
                  Type.Any({
                    description: 'Identifies the target object that the typed link will attach to.',
                  }),
                ]),
              ),
              IdentityAttributeValues: Type.Optional(
                Type.Intersect([
                  AttributeNameAndValueListSchema,
                  Type.Any({ description: 'Identifies the attribute value to update.' }),
                ]),
              ),
            },
            {
              description:
                'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/disable#x-amz-data-partition',
    describeRoute({
      operationId: 'DisableDirectory',
      description:
        'Disables the specified directory. Disabled directories cannot be read or written to. Only enabled directories can be disabled. Disabled directories may be reenabled.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisableDirectoryResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DirectoryDeletedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryDeletedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/directory/enable#x-amz-data-partition',
    describeRoute({
      operationId: 'EnableDirectory',
      description:
        'Enables the specified directory. Only disabled directories can be enabled. Once enabled, the directory can then be read and written to.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnableDirectoryResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DirectoryDeletedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryDeletedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/getappliedschema',
    describeRoute({
      operationId: 'GetAppliedSchemaVersion',
      description:
        'Returns current applied schema version ARN, including the minor version in use.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAppliedSchemaVersionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ SchemaArn: Type.String({ description: 'The ARN of the applied schema.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/directory/get#x-amz-data-partition',
    describeRoute({
      operationId: 'GetDirectory',
      description: 'Retrieves metadata about a directory.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDirectoryResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    describeRoute({
      operationId: 'UpdateFacet',
      description:
        '<p>Does the following:</p> <ol> <li> <p>Adds new <code>Attributes</code>, <code>Rules</code>, or <code>ObjectTypes</code>.</p> </li> <li> <p>Updates existing <code>Attributes</code>, <code>Rules</code>, or <code>ObjectTypes</code>.</p> </li> <li> <p>Deletes existing <code>Attributes</code>, <code>Rules</code>, or <code>ObjectTypes</code>.</p> </li> </ol>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateFacetResponseSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidFacetUpdateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidFacetUpdateExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'FacetNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetNotFoundExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidRuleException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRuleExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 64,
            description: 'The name of the facet.',
          }),
          AttributeUpdates: Type.Optional(
            Type.Array(FacetAttributeUpdateSchema, {
              description:
                'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
            }),
          ),
          ObjectType: Type.Optional(
            Type.Union(
              [
                Type.Literal('NODE'),
                Type.Literal('LEAF_NODE'),
                Type.Literal('POLICY'),
                Type.Literal('INDEX'),
              ],
              {
                description:
                  'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    describeRoute({
      operationId: 'GetFacet',
      description:
        'Gets details of the <a>Facet</a>, such as facet name, attributes, <a>Rule</a>s, or <code>ObjectType</code>. You can call this on all kinds of schema facets -- published, development, or applied.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetFacetResponseSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'FacetNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 64,
            description: 'The name of the facet to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/get#x-amz-data-partition',
    describeRoute({
      operationId: 'GetLinkAttributes',
      description: 'Retrieves attributes that are associated with a typed link.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetLinkAttributesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TypedLinkSpecifier: Type.Object(
            {
              TypedLinkFacet: Type.Optional(
                Type.Intersect([
                  TypedLinkSchemaAndFacetNameSchema,
                  Type.Any({
                    description:
                      'Identifies the typed link facet that is associated with the typed link.',
                  }),
                ]),
              ),
              SourceObjectReference: Type.Optional(
                Type.Intersect([
                  ObjectReferenceSchema,
                  Type.Any({
                    description: 'Identifies the source object that the typed link will attach to.',
                  }),
                ]),
              ),
              TargetObjectReference: Type.Optional(
                Type.Intersect([
                  ObjectReferenceSchema,
                  Type.Any({
                    description: 'Identifies the target object that the typed link will attach to.',
                  }),
                ]),
              ),
              IdentityAttributeValues: Type.Optional(
                Type.Intersect([
                  AttributeNameAndValueListSchema,
                  Type.Any({ description: 'Identifies the attribute value to update.' }),
                ]),
              ),
            },
            {
              description:
                'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
            },
          ),
          AttributeNames: Type.Array(AttributeNameSchema, {
            description: 'A list of attribute names whose values will be retrieved.',
          }),
          ConsistencyLevel: Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')], {
              description:
                'The consistency level at which to retrieve the attributes on a typed link.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/attributes/get#x-amz-data-partition',
    describeRoute({
      operationId: 'GetObjectAttributes',
      description: 'Retrieves attributes within a facet that are associated with an object.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetObjectAttributesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
          'x-amz-consistency-level': Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          SchemaFacet: Type.Object(
            {
              SchemaArn: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description:
                      'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  }),
                ]),
              ),
              FacetName: Type.Optional(
                Type.Intersect([
                  FacetNameSchema,
                  Type.Any({
                    description:
                      'The name of the facet. If this value is set, SchemaArn must also be set.',
                  }),
                ]),
              ),
            },
            { description: 'A facet.' },
          ),
          AttributeNames: Type.Array(AttributeNameSchema, {
            description: 'List of attribute names whose values will be retrieved.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/information#x-amz-data-partition',
    describeRoute({
      operationId: 'GetObjectInformation',
      description: 'Retrieves metadata about an object.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetObjectInformationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
          'x-amz-consistency-level': Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    describeRoute({
      operationId: 'PutSchemaFromJson',
      description:
        'Allows a schema to be updated using JSON upload. Only available for development schemas. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_jsonformat.html#schemas_json">JSON Schema Format</a> for more information.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PutSchemaFromJsonResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidSchemaDocException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidSchemaDocExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidRuleException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRuleExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ Document: Type.String({ description: 'The replacement JSON schema.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    describeRoute({
      operationId: 'GetSchemaAsJson',
      description:
        'Retrieves a JSON representation of the schema. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_jsonformat.html#schemas_json">JSON Schema Format</a> for more information.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSchemaAsJsonResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/get#x-amz-data-partition',
    describeRoute({
      operationId: 'GetTypedLinkFacetInformation',
      description:
        'Returns the identity attribute order for a specific <a>TypedLinkFacet</a>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTypedLinkFacetInformationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FacetNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            description: 'The unique name of the typed link facet.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/applied',
    describeRoute({
      operationId: 'ListAppliedSchemaArns',
      description:
        'Lists schema major versions applied to a directory. If <code>SchemaArn</code> is provided, lists the minor version.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAppliedSchemaArnsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DirectoryArn: Type.String({ description: 'The ARN of the directory you are listing.' }),
          SchemaArn: Type.Optional(
            Type.String({
              description:
                'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
            }),
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/indices#x-amz-data-partition',
    describeRoute({
      operationId: 'ListAttachedIndices',
      description: 'Lists indices attached to the specified object.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAttachedIndicesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
          'x-amz-consistency-level': Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TargetReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/development',
    describeRoute({
      operationId: 'ListDevelopmentSchemaArns',
      description: 'Retrieves each Amazon Resource Name (ARN) of schemas in the development state.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDevelopmentSchemaArnsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/directory/list',
    describeRoute({
      operationId: 'ListDirectories',
      description: 'Lists directories created within an account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDirectoriesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
          state: Type.Optional(
            Type.Union(
              [Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('DELETED')],
              {
                description:
                  'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet/attributes#x-amz-data-partition',
    describeRoute({
      operationId: 'ListFacetAttributes',
      description: 'Retrieves attributes attached to the facet.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFacetAttributesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'FacetNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 64,
            description: 'The name of the facet whose attributes will be retrieved.',
          }),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/facet/list#x-amz-data-partition',
    describeRoute({
      operationId: 'ListFacetNames',
      description: 'Retrieves the names of facets that exist in a schema.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFacetNamesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/incoming#x-amz-data-partition',
    describeRoute({
      operationId: 'ListIncomingTypedLinks',
      description:
        'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListIncomingTypedLinksResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          FilterAttributeRanges: Type.Optional(
            Type.Array(TypedLinkAttributeRangeSchema, {
              description:
                'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
            }),
          ),
          FilterTypedLink: Type.Optional(
            Type.Object(
              {
                SchemaArn: Type.Optional(
                  Type.Intersect([
                    ArnSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                    }),
                  ]),
                ),
                TypedLinkName: Type.Optional(
                  Type.Intersect([
                    TypedLinkNameSchema,
                    Type.Any({ description: 'The unique name of the typed link facet.' }),
                  ]),
                ),
              },
              {
                description:
                  'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
              },
            ),
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
          ConsistencyLevel: Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')], {
              description: 'The consistency level to execute the request at.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/index/targets#x-amz-data-partition',
    describeRoute({
      operationId: 'ListIndex',
      description: 'Lists objects attached to the specified index.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListIndexResponseSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'NotIndexException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotIndexExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
          'x-amz-consistency-level': Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          RangesOnIndexedValues: Type.Optional(
            Type.Array(ObjectAttributeRangeSchema, {
              description: 'Specifies the ranges of indexed values that you want to query.',
            }),
          ),
          IndexReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The maximum number of objects in a single page to retrieve from the index during a request. For more information, see <a href="http://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
            }),
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/managed',
    describeRoute({
      operationId: 'ListManagedSchemaArns',
      description:
        'Lists the major version families of each managed schema. If a major version ARN is provided as SchemaArn, the minor version revisions in that family are listed instead.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListManagedSchemaArnsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          SchemaArn: Type.Optional(
            Type.String({
              description:
                'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
            }),
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/attributes#x-amz-data-partition',
    describeRoute({
      operationId: 'ListObjectAttributes',
      description: 'Lists all attributes that are associated with an object. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListObjectAttributesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
          'x-amz-consistency-level': Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The maximum number of items to be retrieved in a single call. This is an approximate number.',
            }),
          ),
          FacetFilter: Type.Optional(
            Type.Object(
              {
                SchemaArn: Type.Optional(
                  Type.Intersect([
                    ArnSchema,
                    Type.Any({
                      description:
                        'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                    }),
                  ]),
                ),
                FacetName: Type.Optional(
                  Type.Intersect([
                    FacetNameSchema,
                    Type.Any({
                      description:
                        'The name of the facet. If this value is set, SchemaArn must also be set.',
                    }),
                  ]),
                ),
              },
              { description: 'A facet.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/children#x-amz-data-partition',
    describeRoute({
      operationId: 'ListObjectChildren',
      description:
        'Returns a paginated list of child objects that are associated with a given object.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListObjectChildrenResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'NotNodeException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotNodeExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
          'x-amz-consistency-level': Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The maximum number of items to be retrieved in a single call. This is an approximate number.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/parentpaths#x-amz-data-partition',
    describeRoute({
      operationId: 'ListObjectParentPaths',
      description:
        '<p>Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directorystructure.html">Directory Structure</a>.</p> <p>Use this API to evaluate all parents for an object. The call returns all objects from the root of the directory up to the requested object. The API returns the number of paths based on user-defined <code>MaxResults</code>, in case there are multiple paths to the parent. The order of the paths and nodes returned is consistent among multiple API calls unless the objects are deleted or moved. Paths not leading to the directory root are ignored from the target object.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListObjectParentPathsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The maximum number of items to be retrieved in a single call. This is an approximate number.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/parent#x-amz-data-partition',
    describeRoute({
      operationId: 'ListObjectParents',
      description:
        'Lists parent objects that are associated with a given object in pagination fashion.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListObjectParentsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'CannotListParentOfRootException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CannotListParentOfRootExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
          'x-amz-consistency-level': Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The maximum number of items to be retrieved in a single call. This is an approximate number.',
            }),
          ),
          IncludeAllLinksToEachParent: Type.Optional(
            Type.Boolean({
              description:
                'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/object/policy#x-amz-data-partition',
    describeRoute({
      operationId: 'ListObjectPolicies',
      description: 'Returns policies attached to an object in pagination fashion.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListObjectPoliciesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
          'x-amz-consistency-level': Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The maximum number of items to be retrieved in a single call. This is an approximate number.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/outgoing#x-amz-data-partition',
    describeRoute({
      operationId: 'ListOutgoingTypedLinks',
      description:
        'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListOutgoingTypedLinksResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          FilterAttributeRanges: Type.Optional(
            Type.Array(TypedLinkAttributeRangeSchema, {
              description:
                'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
            }),
          ),
          FilterTypedLink: Type.Optional(
            Type.Object(
              {
                SchemaArn: Type.Optional(
                  Type.Intersect([
                    ArnSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                    }),
                  ]),
                ),
                TypedLinkName: Type.Optional(
                  Type.Intersect([
                    TypedLinkNameSchema,
                    Type.Any({ description: 'The unique name of the typed link facet.' }),
                  ]),
                ),
              },
              {
                description:
                  'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
              },
            ),
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
          ConsistencyLevel: Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')], {
              description: 'The consistency level to execute the request at.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/policy/attachment#x-amz-data-partition',
    describeRoute({
      operationId: 'ListPolicyAttachments',
      description:
        'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListPolicyAttachmentsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'NotPolicyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotPolicyExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
          'x-amz-consistency-level': Type.Optional(
            Type.Union([Type.Literal('SERIALIZABLE'), Type.Literal('EVENTUAL')]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          PolicyReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The maximum number of items to be retrieved in a single call. This is an approximate number.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/schema/published',
    describeRoute({
      operationId: 'ListPublishedSchemaArns',
      description:
        'Lists the major version families of each published schema. If a major version ARN is provided as <code>SchemaArn</code>, the minor version revisions in that family are listed instead.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListPublishedSchemaArnsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          SchemaArn: Type.Optional(
            Type.String({
              description:
                'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
            }),
          ),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/tags',
    describeRoute({
      operationId: 'ListTagsForResource',
      description:
        'Returns tags for a resource. Tagging is currently supported only for directories with a limit of 50 tags per directory. All 50 tags are returned for a given directory with this API call.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTagsForResourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidTaggingRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTaggingRequestExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ResourceArn: Type.String({
            description:
              'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
          }),
          NextToken: Type.Optional(
            Type.String({
              description:
                'The pagination token. This is for future use. Currently pagination is not supported for tagging.',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 50,
              description:
                'The <code>MaxResults</code> parameter sets the maximum number of results returned in a single page. This is for future use and is not supported currently.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/attributes#x-amz-data-partition',
    describeRoute({
      operationId: 'ListTypedLinkFacetAttributes',
      description:
        'Returns a paginated list of all attribute definitions for a particular <a>TypedLinkFacet</a>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTypedLinkFacetAttributesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'FacetNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            description: 'The unique name of the typed link facet.',
          }),
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/facet/list#x-amz-data-partition',
    describeRoute({
      operationId: 'ListTypedLinkFacetNames',
      description:
        'Returns a paginated list of <code>TypedLink</code> facet names for a particular schema. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTypedLinkFacetNamesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          NextToken: Type.Optional(Type.String({ description: 'The pagination token.' })),
          MaxResults: Type.Optional(
            Type.Integer({ minimum: 1, description: 'The maximum number of results to retrieve.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/policy/lookup#x-amz-data-partition',
    describeRoute({
      operationId: 'LookupPolicy',
      description:
        'Lists all policies from the root of the <a>Directory</a> to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don\'t have the policies attached, it returns the <code>ObjectIdentifier</code> for such objects. If policies are present, it returns <code>ObjectIdentifier</code>, <code>policyId</code>, and <code>policyType</code>. Paths that don\'t lead to the root from the target object are ignored. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LookupPolicyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          NextToken: Type.Optional(
            Type.String({ description: 'The token to request the next page of results.' }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The maximum number of items to be retrieved in a single call. This is an approximate number.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/publish#x-amz-data-partition',
    describeRoute({
      operationId: 'PublishSchema',
      description:
        'Publishes a development schema with a major version and a recommended minor version.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublishSchemaResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'SchemaAlreadyPublishedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SchemaAlreadyPublishedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Version: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 10,
            description:
              'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
          }),
          MinorVersion: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9._-]*$',
              minLength: 1,
              maxLength: 10,
              description:
                'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
            }),
          ),
          Name: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9._-]*$',
              minLength: 1,
              maxLength: 32,
              description:
                'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/facets/delete#x-amz-data-partition',
    describeRoute({
      operationId: 'RemoveFacetFromObject',
      description: 'Removes the specified facet from the specified object.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveFacetFromObjectResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          SchemaFacet: Type.Object(
            {
              SchemaArn: Type.Optional(
                Type.Intersect([
                  ArnSchema,
                  Type.Any({
                    description:
                      'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  }),
                ]),
              ),
              FacetName: Type.Optional(
                Type.Intersect([
                  FacetNameSchema,
                  Type.Any({
                    description:
                      'The name of the facet. If this value is set, SchemaArn must also be set.',
                  }),
                ]),
              ),
            },
            { description: 'A facet.' },
          ),
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/tags/add',
    describeRoute({
      operationId: 'TagResource',
      description: 'An API operation for adding tags to a resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagResourceResponseSchema)) },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidTaggingRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTaggingRequestExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ResourceArn: Type.String({
            description:
              'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
          }),
          Tags: Type.Array(TagSchema, { description: 'A list of tag key-value pairs.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/tags/remove',
    describeRoute({
      operationId: 'UntagResource',
      description: 'An API operation for removing tags from a resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UntagResourceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidTaggingRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTaggingRequestExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ResourceArn: Type.String({
            description:
              'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
          }),
          TagKeys: Type.Array(TagKeySchema, {
            description: 'Keys of the tag that need to be removed from the resource.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/update#x-amz-data-partition',
    describeRoute({
      operationId: 'UpdateLinkAttributes',
      description:
        'Updates a given typed link’s attributes. Attributes to be updated must not contribute to the typed link’s identity, as defined by its <code>IdentityAttributeOrder</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateLinkAttributesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TypedLinkSpecifier: Type.Object(
            {
              TypedLinkFacet: Type.Optional(
                Type.Intersect([
                  TypedLinkSchemaAndFacetNameSchema,
                  Type.Any({
                    description:
                      'Identifies the typed link facet that is associated with the typed link.',
                  }),
                ]),
              ),
              SourceObjectReference: Type.Optional(
                Type.Intersect([
                  ObjectReferenceSchema,
                  Type.Any({
                    description: 'Identifies the source object that the typed link will attach to.',
                  }),
                ]),
              ),
              TargetObjectReference: Type.Optional(
                Type.Intersect([
                  ObjectReferenceSchema,
                  Type.Any({
                    description: 'Identifies the target object that the typed link will attach to.',
                  }),
                ]),
              ),
              IdentityAttributeValues: Type.Optional(
                Type.Intersect([
                  AttributeNameAndValueListSchema,
                  Type.Any({ description: 'Identifies the attribute value to update.' }),
                ]),
              ),
            },
            {
              description:
                'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
            },
          ),
          AttributeUpdates: Type.Array(LinkAttributeUpdateSchema, {
            description: 'The attributes update structure.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/object/update#x-amz-data-partition',
    describeRoute({
      operationId: 'UpdateObjectAttributes',
      description: "Updates a given object's attributes.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateObjectAttributesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'DirectoryNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryNotEnabledExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'LinkNameAlreadyInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LinkNameAlreadyInUseExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ObjectReference: Type.Object(
            {
              Selector: Type.Optional(
                Type.Intersect([
                  SelectorObjectReferenceSchema,
                  Type.Any({
                    description:
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'The reference that identifies an object.' },
          ),
          AttributeUpdates: Type.Array(ObjectAttributeUpdateSchema, {
            description: 'The attributes update structure.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/update#x-amz-data-partition',
    describeRoute({
      operationId: 'UpdateSchema',
      description:
        'Updates the schema name with a new name. Only development schema names can be updated.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateSchemaResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 32,
            description: 'The name of the schema.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/typedlink/facet#x-amz-data-partition',
    describeRoute({
      operationId: 'UpdateTypedLinkFacet',
      description:
        'Updates a <a>TypedLinkFacet</a>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateTypedLinkFacetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'FacetValidationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetValidationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidFacetUpdateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidFacetUpdateExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'FacetNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacetNotFoundExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidRuleException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRuleExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-data-partition': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            description: 'The unique name of the typed link facet.',
          }),
          AttributeUpdates: Type.Array(TypedLinkFacetAttributeUpdateSchema, {
            description: 'Attributes update structure.',
          }),
          IdentityAttributeOrder: Type.Array(AttributeNameSchema, {
            description:
              'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/upgradeapplied',
    describeRoute({
      operationId: 'UpgradeAppliedSchema',
      description:
        'Upgrades a single directory in-place using the <code>PublishedSchemaArn</code> with schema updates found in <code>MinorVersion</code>. Backwards-compatible minor version upgrades are instantaneously available for readers on all objects in the directory. Note: This is a synchronous API call and upgrades only one schema on a given directory per call. To upgrade multiple directories from one schema, you would need to call this API on each directory.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpgradeAppliedSchemaResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'IncompatibleSchemaException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IncompatibleSchemaExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidAttachmentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidAttachmentExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'SchemaAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SchemaAlreadyExistsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          PublishedSchemaArn: Type.String({
            description: 'The revision of the published schema to upgrade the directory to.',
          }),
          DirectoryArn: Type.String({
            description: 'The ARN for the directory to which the upgraded schema will be applied.',
          }),
          DryRun: Type.Optional(
            Type.Boolean({
              description:
                'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/amazonclouddirectory/2017-01-11/schema/upgradepublished',
    describeRoute({
      operationId: 'UpgradePublishedSchema',
      description:
        'Upgrades a published schema under a new minor version revision using the current contents of <code>DevelopmentSchemaArn</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpgradePublishedSchemaResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidArnException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
          },
        },
        '482': {
          description: 'RetryableConflictException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RetryableConflictExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'IncompatibleSchemaException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IncompatibleSchemaExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidAttachmentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidAttachmentExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DevelopmentSchemaArn: Type.String({
            description: 'The ARN of the development schema with the changes used for the upgrade.',
          }),
          PublishedSchemaArn: Type.String({
            description: 'The ARN of the published schema to be upgraded.',
          }),
          MinorVersion: Type.String({
            pattern: '^[a-zA-Z0-9._-]*$',
            minLength: 1,
            maxLength: 10,
            description:
              'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
          }),
          DryRun: Type.Optional(
            Type.Boolean({
              description:
                'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
