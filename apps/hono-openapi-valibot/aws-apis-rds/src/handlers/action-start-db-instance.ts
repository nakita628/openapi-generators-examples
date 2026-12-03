import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  DBInstanceNotFoundFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  DBSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidSubnetSchema,
  DBSubnetGroupDoesNotCoverEnoughAZsSchema,
  InsufficientDBInstanceCapacityFaultSchema,
  AuthorizationNotFoundFaultSchema,
  StartDBInstanceResultSchema,
} from '../components'

export const actionStartDbInstanceHandler = new Hono()
  .get(
    '/#Action=StartDBInstance',
    describeRoute({
      operationId: 'GET_StartDBInstance',
      description:
        '<p>Starts an Amazon RDS DB instance that was stopped using the Amazon Web Services console, the stop-db-instance CLI command, or the StopDBInstance action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StartInstance.html"> Starting an Amazon RDS DB instance That Was Previously Stopped</a> in the <i>Amazon RDS User Guide.</i> </p> <note> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL. For Aurora DB clusters, use <code>StartDBCluster</code> instead.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartDBInstanceResultSchema) } },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '482': {
          description: 'InsufficientDBInstanceCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientDBInstanceCapacityFaultSchema) } },
        },
        '483': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupDoesNotCoverEnoughAZsSchema) } },
        },
        '485': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '487': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '488': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '489': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '490': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DBInstanceIdentifier: v.string(),
        Action: v.literal('StartDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=StartDBInstance',
    describeRoute({
      operationId: 'POST_StartDBInstance',
      description:
        '<p>Starts an Amazon RDS DB instance that was stopped using the Amazon Web Services console, the stop-db-instance CLI command, or the StopDBInstance action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StartInstance.html"> Starting an Amazon RDS DB instance That Was Previously Stopped</a> in the <i>Amazon RDS User Guide.</i> </p> <note> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL. For Aurora DB clusters, use <code>StartDBCluster</code> instead.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartDBInstanceResultSchema) } },
        },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '482': {
          description: 'InsufficientDBInstanceCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientDBInstanceCapacityFaultSchema) } },
        },
        '483': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupDoesNotCoverEnoughAZsSchema) } },
        },
        '485': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '487': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '488': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '489': {
          description: 'AuthorizationNotFoundFault',
          content: { 'text/xml': { schema: resolver(AuthorizationNotFoundFaultSchema) } },
        },
        '490': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('StartDBInstance'), Version: v.literal('2014-10-31') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
