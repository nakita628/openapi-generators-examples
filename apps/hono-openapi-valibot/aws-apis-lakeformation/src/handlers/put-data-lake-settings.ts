import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const putDataLakeSettingsHandler = new Hono().post(
  '/PutDataLakeSettings',
  describeRoute({
    operationId: 'PutDataLakeSettings',
    description:
      '<p>Sets the list of data lake administrators who have admin privileges on all resources managed by Lake Formation. For more information on admin privileges, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/lake-formation-permissions.html">Granting Lake Formation Permissions</a>.</p> <p>This API replaces the current list of data lake admins with the new list being passed. To add an admin, fetch the current list and add the new admin to that list and pass that list in this API.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutDataLakeSettingsResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ),
      DataLakeSettings: v.pipe(
        v.partial(
          v.object({
            DataLakeAdmins: v.intersect([
              DataLakePrincipalListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of Lake Formation principals. Supported principals are IAM users or IAM roles.',
                ),
              ),
            ]),
            CreateDatabaseDefaultPermissions: v.intersect([
              PrincipalPermissionsListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
                ),
              ),
            ]),
            CreateTableDefaultPermissions: v.intersect([
              PrincipalPermissionsListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
                ),
              ),
            ]),
            Parameters: v.intersect([
              ParametersMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A key-value map that provides an additional configuration on your data lake. CrossAccountVersion is the key you can configure in the Parameters field. Accepted values for the CrossAccountVersion key are 1, 2, and 3.',
                ),
              ),
            ]),
            TrustedResourceOwners: v.intersect([
              TrustedResourceOwnersSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs). The user ARNs can be logged in the resource owner's CloudTrail log.</p> <p>You may want to specify this property when you are in a high-trust boundary, such as the same team or company. </p>",
                ),
              ),
            ]),
            AllowExternalDataFiltering: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Whether to allow Amazon EMR clusters to access data managed by Lake Formation. </p> <p>If true, you allow Amazon EMR clusters to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>If false or null, no Amazon EMR clusters will be able to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>For more information, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#emr-switch">(Optional) Allow Data Filtering on Amazon EMR</a>.</p>',
                ),
              ),
            ]),
            ExternalDataFilteringAllowList: v.intersect([
              DataLakePrincipalListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of the account IDs of Amazon Web Services accounts with Amazon EMR clusters that are to perform data filtering.&gt;',
                ),
              ),
            ]),
            AuthorizedSessionTagValueList: v.intersect([
              AuthorizedSessionTagValueListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user\'s role while assuming it. Lake Formation will publish the acceptable key-value pair, for example key = "LakeFormationTrustedCaller" and value = "TRUE" and the third party integrator must properly tag the temporary security credentials that will be used to call Lake Formation\'s administrative APIs.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
