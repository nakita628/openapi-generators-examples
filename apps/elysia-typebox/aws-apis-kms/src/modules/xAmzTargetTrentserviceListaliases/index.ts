import { Elysia } from 'elysia'
import {
  AliasListSchema,
  AliasListEntrySchema,
  AliasNameTypeSchema,
  ArnTypeSchema,
  BooleanTypeSchema,
  DateTypeSchema,
  DependencyTimeoutExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidMarkerExceptionSchema,
  KMSInternalExceptionSchema,
  KeyIdTypeSchema,
  LimitTypeSchema,
  ListAliasesRequestSchema,
  ListAliasesResponseSchema,
  MarkerTypeSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceListaliasesModel } from './model'

export const xAmzTargetTrentserviceListaliases = new Elysia()
  .model({
    AliasList: AliasListSchema,
    AliasListEntry: AliasListEntrySchema,
    AliasNameType: AliasNameTypeSchema,
    ArnType: ArnTypeSchema,
    BooleanType: BooleanTypeSchema,
    DateType: DateTypeSchema,
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidMarkerException: InvalidMarkerExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    LimitType: LimitTypeSchema,
    ListAliasesRequest: ListAliasesRequestSchema,
    ListAliasesResponse: ListAliasesResponseSchema,
    MarkerType: MarkerTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=TrentService.ListAliases', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTrentserviceListaliasesModel.ListAliasesQuery,
    headers: XAmzTargetTrentserviceListaliasesModel.ListAliasesHeaders,
    body: 'ListAliasesRequest',
    response: {
      200: 'ListAliasesResponse',
      480: 'DependencyTimeoutException',
      481: 'InvalidMarkerException',
      482: 'KMSInternalException',
      483: 'InvalidArnException',
      484: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of aliases in the caller\'s Amazon Web Services account and region. For more information about aliases, see <a>CreateAlias</a>.</p> <p>By default, the <code>ListAliases</code> operation returns all aliases in the account and region. To get only the aliases associated with a particular KMS key, use the <code>KeyId</code> parameter.</p> <p>The <code>ListAliases</code> response can include aliases that you created and associated with your customer managed keys, and aliases that Amazon Web Services created and associated with Amazon Web Services managed keys in your account. You can recognize Amazon Web Services aliases because their names have the format <code>aws/&lt;service-name&gt;</code>, such as <code>aws/dynamodb</code>.</p> <p>The response might also include aliases that have no <code>TargetKeyId</code> field. These are predefined aliases that Amazon Web Services has created but has not yet associated with a KMS key. Aliases that Amazon Web Services creates in your account, including predefined aliases, do not count against your <a href="https://docs.aws.amazon.com/kms/latest/developerguide/limits.html#aliases-limit">KMS aliases quota</a>.</p> <p> <b>Cross-account use</b>: No. <code>ListAliases</code> does not return aliases in other Amazon Web Services accounts.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:ListAliases</a> (IAM policy)</p> <p>For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-alias.html#alias-access">Controlling access to aliases</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateAlias</a> </p> </li> <li> <p> <a>DeleteAlias</a> </p> </li> <li> <p> <a>UpdateAlias</a> </p> </li> </ul>',
      operationId: 'ListAliases',
    },
  })
