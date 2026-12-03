import { Elysia } from 'elysia'
import {
  AuthenticationTypeSchema,
  BooleanSchema,
  DescribeUserStackAssociationsRequestSchema,
  DescribeUserStackAssociationsResultSchema,
  InvalidParameterCombinationExceptionSchema,
  MaxResultsSchema,
  OperationNotPermittedExceptionSchema,
  StringSchema,
  UserStackAssociationSchema,
  UserStackAssociationListSchema,
  UsernameSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDescribeuserstackassociationsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDescribeuserstackassociations = new Elysia()
  .model({
    AuthenticationType: AuthenticationTypeSchema,
    Boolean: BooleanSchema,
    DescribeUserStackAssociationsRequest: DescribeUserStackAssociationsRequestSchema,
    DescribeUserStackAssociationsResult: DescribeUserStackAssociationsResultSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    MaxResults: MaxResultsSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    String: StringSchema,
    UserStackAssociation: UserStackAssociationSchema,
    UserStackAssociationList: UserStackAssociationListSchema,
    Username: UsernameSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceDescribeuserstackassociationsModel.DescribeUserStackAssociationsHeaders,
      body: 'DescribeUserStackAssociationsRequest',
      response: {
        200: 'DescribeUserStackAssociationsResult',
        480: 'InvalidParameterCombinationException',
        481: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves a list that describes the UserStackAssociation objects. You must specify either or both of the following:</p> <ul> <li> <p>The stack name</p> </li> <li> <p>The user name (email address of the user associated with the stack) and the authentication type for the user</p> </li> </ul>',
        operationId: 'DescribeUserStackAssociations',
      },
    },
  )
