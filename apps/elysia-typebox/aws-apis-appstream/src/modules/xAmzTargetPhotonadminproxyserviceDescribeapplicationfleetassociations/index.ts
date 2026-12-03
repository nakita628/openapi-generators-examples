import { Elysia } from 'elysia'
import {
  ApplicationFleetAssociationSchema,
  ApplicationFleetAssociationListSchema,
  ArnSchema,
  DescribeApplicationFleetAssociationsRequestSchema,
  DescribeApplicationFleetAssociationsResultSchema,
  IntegerSchema,
  InvalidParameterCombinationExceptionSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDescribeapplicationfleetassociationsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDescribeapplicationfleetassociations = new Elysia()
  .model({
    ApplicationFleetAssociation: ApplicationFleetAssociationSchema,
    ApplicationFleetAssociationList: ApplicationFleetAssociationListSchema,
    Arn: ArnSchema,
    DescribeApplicationFleetAssociationsRequest: DescribeApplicationFleetAssociationsRequestSchema,
    DescribeApplicationFleetAssociationsResult: DescribeApplicationFleetAssociationsResultSchema,
    Integer: IntegerSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceDescribeapplicationfleetassociationsModel.DescribeApplicationFleetAssociationsHeaders,
      body: 'DescribeApplicationFleetAssociationsRequest',
      response: {
        200: 'DescribeApplicationFleetAssociationsResult',
        480: 'InvalidParameterCombinationException',
        481: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves a list that describes one or more application fleet associations. Either ApplicationArn or FleetName must be specified.',
        operationId: 'DescribeApplicationFleetAssociations',
      },
    },
  )
