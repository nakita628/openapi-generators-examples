import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const AccountModel = {
  DescribeAccountSubscriptionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  DescribeAccountSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAccountSubscriptionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  CreateAccountSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAccountSubscriptionBody: t.Object({
    Edition: t.UnionEnum(['STANDARD', 'ENTERPRISE', 'ENTERPRISE_AND_Q'], {
      description:
        '<p>The edition of Amazon QuickSight that you want your account to have. Currently, you can choose from <code>ENTERPRISE</code> or <code>ENTERPRISE_AND_Q</code>.</p> <p>If you choose <code>ENTERPRISE_AND_Q</code>, the following parameters are required:</p> <ul> <li> <p> <code>FirstName</code> </p> </li> <li> <p> <code>LastName</code> </p> </li> <li> <p> <code>EmailAddress</code> </p> </li> <li> <p> <code>ContactNumber</code> </p> </li> </ul>',
      default: undefined,
    }),
    AuthenticationMethod: t.UnionEnum(['IAM_AND_QUICKSIGHT', 'IAM_ONLY', 'ACTIVE_DIRECTORY'], {
      description:
        '<p>The method that you want to use to authenticate your Amazon QuickSight account. Currently, the valid values for this parameter are <code>IAM_AND_QUICKSIGHT</code>, <code>IAM_ONLY</code>, and <code>ACTIVE_DIRECTORY</code>.</p> <p>If you choose <code>ACTIVE_DIRECTORY</code>, provide an <code>ActiveDirectoryName</code> and an <code>AdminGroup</code> associated with your Active Directory.</p>',
      default: undefined,
    }),
    AccountName: t.String({
      description:
        "The name of your Amazon QuickSight account. This name is unique over all of Amazon Web Services, and it appears only when users sign in. You can't change <code>AccountName</code> value after the Amazon QuickSight account is created.",
    }),
    NotificationEmail: t.String({
      description:
        'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon QuickSight account or Amazon QuickSight subscription.',
    }),
    ActiveDirectoryName: t.Optional(
      t.String({
        description:
          'The name of your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
      }),
    ),
    Realm: t.Optional(
      t.String({
        description:
          'The realm of the Active Directory that is associated with your Amazon QuickSight account. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
      }),
    ),
    DirectoryId: t.Optional(
      t.String({
        description:
          'The ID of the Active Directory that is associated with your Amazon QuickSight account.',
      }),
    ),
    AdminGroup: t.Optional(
      t.Array(StringSchema, {
        description:
          'The admin group associated with your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
      }),
    ),
    AuthorGroup: t.Optional(
      t.Array(StringSchema, {
        description:
          'The author group associated with your Active Directory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
      }),
    ),
    ReaderGroup: t.Optional(
      t.Array(StringSchema, {
        description:
          'The reader group associated with your Active Direcrtory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the <i>Amazon QuickSight User Guide</i>.',
      }),
    ),
    FirstName: t.Optional(
      t.String({
        description:
          'The first name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
      }),
    ),
    LastName: t.Optional(
      t.String({
        description:
          'The last name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
      }),
    ),
    EmailAddress: t.Optional(
      t.String({
        description:
          'The email address of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
      }),
    ),
    ContactNumber: t.Optional(
      t.String({
        description:
          'A 10-digit phone number for the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
      }),
    ),
  }),
  DeleteAccountSubscriptionParams: t.Object({
    AwsAccountId: t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
  }),
  DeleteAccountSubscriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
