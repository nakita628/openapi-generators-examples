import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  PutDataLakeSettingsResponseSchema,
  DataLakePrincipalListSchema,
  PrincipalPermissionsListSchema,
  ParametersMapSchema,
  TrustedResourceOwnersSchema,
  NullableBooleanSchema,
  AuthorizedSessionTagValueListSchema,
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

export const putDataLakeSettingsHandler = new Hono().post(
  '/PutDataLakeSettings',
  describeRoute({
    operationId: 'PutDataLakeSettings',
    description:
      '<p>Sets the list of data lake administrators who have admin privileges on all resources managed by Lake Formation. For more information on admin privileges, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/lake-formation-permissions.html">Granting Lake Formation Permissions</a>.</p> <p>This API replaces the current list of data lake admins with the new list being passed. To add an admin, fetch the current list and add the new admin to that list and pass that list in this API.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PutDataLakeSettingsResponseSchema)),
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
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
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
        CatalogId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
        ),
        DataLakeSettings: Type.Object(
          {
            DataLakeAdmins: Type.Optional(
              Type.Intersect([
                DataLakePrincipalListSchema,
                Type.Any({
                  description:
                    'A list of Lake Formation principals. Supported principals are IAM users or IAM roles.',
                }),
              ]),
            ),
            CreateDatabaseDefaultPermissions: Type.Optional(
              Type.Intersect([
                PrincipalPermissionsListSchema,
                Type.Any({
                  description:
                    '<p>Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
                }),
              ]),
            ),
            CreateTableDefaultPermissions: Type.Optional(
              Type.Intersect([
                PrincipalPermissionsListSchema,
                Type.Any({
                  description:
                    '<p>Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
                }),
              ]),
            ),
            Parameters: Type.Optional(
              Type.Intersect([
                ParametersMapSchema,
                Type.Any({
                  description:
                    'A key-value map that provides an additional configuration on your data lake. CrossAccountVersion is the key you can configure in the Parameters field. Accepted values for the CrossAccountVersion key are 1, 2, and 3.',
                }),
              ]),
            ),
            TrustedResourceOwners: Type.Optional(
              Type.Intersect([
                TrustedResourceOwnersSchema,
                Type.Any({
                  description:
                    "<p>A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs). The user ARNs can be logged in the resource owner's CloudTrail log.</p> <p>You may want to specify this property when you are in a high-trust boundary, such as the same team or company. </p>",
                }),
              ]),
            ),
            AllowExternalDataFiltering: Type.Optional(
              Type.Intersect([
                NullableBooleanSchema,
                Type.Any({
                  description:
                    '<p>Whether to allow Amazon EMR clusters to access data managed by Lake Formation. </p> <p>If true, you allow Amazon EMR clusters to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>If false or null, no Amazon EMR clusters will be able to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>For more information, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#emr-switch">(Optional) Allow Data Filtering on Amazon EMR</a>.</p>',
                }),
              ]),
            ),
            ExternalDataFilteringAllowList: Type.Optional(
              Type.Intersect([
                DataLakePrincipalListSchema,
                Type.Any({
                  description:
                    'A list of the account IDs of Amazon Web Services accounts with Amazon EMR clusters that are to perform data filtering.&gt;',
                }),
              ]),
            ),
            AuthorizedSessionTagValueList: Type.Optional(
              Type.Intersect([
                AuthorizedSessionTagValueListSchema,
                Type.Any({
                  description:
                    'Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user\'s role while assuming it. Lake Formation will publish the acceptable key-value pair, for example key = "LakeFormationTrustedCaller" and value = "TRUE" and the third party integrator must properly tag the temporary security credentials that will be used to call Lake Formation\'s administrative APIs.',
                }),
              ]),
            ),
          },
          {
            description:
              'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
          },
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
