import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema } from '../components'

export const accountHandler = new Hono()
  .get(
    '/account/:AwsAccountId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:AwsAccountId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        Edition: Type.Union(
          [Type.Literal('STANDARD'), Type.Literal('ENTERPRISE'), Type.Literal('ENTERPRISE_AND_Q')],
          {
            description:
              '<p>The edition of Amazon QuickSight that you want your account to have. Currently, you can choose from <code>ENTERPRISE</code> or <code>ENTERPRISE_AND_Q</code>.</p> <p>If you choose <code>ENTERPRISE_AND_Q</code>, the following parameters are required:</p> <ul> <li> <p> <code>FirstName</code> </p> </li> <li> <p> <code>LastName</code> </p> </li> <li> <p> <code>EmailAddress</code> </p> </li> <li> <p> <code>ContactNumber</code> </p> </li> </ul>',
          },
        ),
        AuthenticationMethod: Type.Union(
          [
            Type.Literal('IAM_AND_QUICKSIGHT'),
            Type.Literal('IAM_ONLY'),
            Type.Literal('ACTIVE_DIRECTORY'),
          ],
          {
            description:
              '<p>The method that you want to use to authenticate your Amazon QuickSight account. Currently, the valid values for this parameter are <code>IAM_AND_QUICKSIGHT</code>, <code>IAM_ONLY</code>, and <code>ACTIVE_DIRECTORY</code>.</p> <p>If you choose <code>ACTIVE_DIRECTORY</code>, provide an <code>ActiveDirectoryName</code> and an <code>AdminGroup</code> associated with your Active Directory.</p>',
          },
        ),
        AccountName: Type.String({
          description:
            "The name of your Amazon QuickSight account. This name is unique over all of Amazon Web Services, and it appears only when users sign in. You can't change <code>AccountName</code> value after the Amazon QuickSight account is created.",
        }),
        NotificationEmail: Type.String({
          description:
            'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon QuickSight account or Amazon QuickSight subscription.',
        }),
        ActiveDirectoryName: Type.Optional(
          Type.String({
            description:
              'The name of your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
          }),
        ),
        Realm: Type.Optional(
          Type.String({
            description:
              'The realm of the Active Directory that is associated with your Amazon QuickSight account. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
          }),
        ),
        DirectoryId: Type.Optional(
          Type.String({
            description:
              'The ID of the Active Directory that is associated with your Amazon QuickSight account.',
          }),
        ),
        AdminGroup: Type.Optional(
          Type.Array(StringSchema, {
            description:
              'The admin group associated with your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
          }),
        ),
        AuthorGroup: Type.Optional(
          Type.Array(StringSchema, {
            description:
              'The author group associated with your Active Directory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
          }),
        ),
        ReaderGroup: Type.Optional(
          Type.Array(StringSchema, {
            description:
              'The reader group associated with your Active Direcrtory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the <i>Amazon QuickSight User Guide</i>.',
          }),
        ),
        FirstName: Type.Optional(
          Type.String({
            description:
              'The first name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
          }),
        ),
        LastName: Type.Optional(
          Type.String({
            description:
              'The last name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
          }),
        ),
        EmailAddress: Type.Optional(
          Type.String({
            description:
              'The email address of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
          }),
        ),
        ContactNumber: Type.Optional(
          Type.String({
            description:
              'A 10-digit phone number for the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:AwsAccountId',
    tbValidator(
      'param',
      Type.Object({
        AwsAccountId: Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
