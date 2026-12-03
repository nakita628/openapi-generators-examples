import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArchitectureValuesSchema,
  BooleanSchema,
  DiskImageSchema,
  InstanceTypeSchema,
  PlacementSchema,
  SecurityGroupIdStringListSchema,
  SecurityGroupStringListSchema,
  ShutdownBehaviorSchema,
  StringSchema,
  SubnetIdSchema,
  UserDataSchema,
} from '../components'

const t = initTRPC.create()

export const ActionImportInstanceRouter = t.router({
  getActionImportInstance: t.procedure
    .input(
      type({
        'Description?': 'string',
        'DiskImage?': type(DiskImageSchema).array(),
        'DryRun?': 'boolean',
        'LaunchSpecification?': type({
          'AdditionalInfo?': type(StringSchema).and(type('unknown').describe('Reserved.')),
          'Architecture?': type(ArchitectureValuesSchema).and(
            type('unknown').describe('The architecture of the instance.'),
          ),
          'GroupIds?': type(SecurityGroupIdStringListSchema).and(
            type('unknown').describe('The security group IDs.'),
          ),
          'GroupNames?': type(SecurityGroupStringListSchema).and(
            type('unknown').describe('The security group names.'),
          ),
          'InstanceInitiatedShutdownBehavior?': type(ShutdownBehaviorSchema).and(
            type('unknown').describe(
              'Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).',
            ),
          ),
          'InstanceType?': type(InstanceTypeSchema).and(
            type('unknown').describe(
              'The instance type. For more information about the instance types that you can import, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmie_prereqs.html#vmimport-instance-types">Instance Types</a> in the VM Import/Export User Guide.',
            ),
          ),
          'Monitoring?': type(BooleanSchema).and(
            type('unknown').describe('Indicates whether monitoring is enabled.'),
          ),
          'Placement?': type(PlacementSchema).and(
            type('unknown').describe('The placement information for the instance.'),
          ),
          'PrivateIpAddress?': type(StringSchema).and(
            type('unknown').describe(
              '[EC2-VPC] An available IP address from the IP address range of the subnet.',
            ),
          ),
          'SubnetId?': type(SubnetIdSchema).and(
            type('unknown').describe(
              '[EC2-VPC] The ID of the subnet in which to launch the instance.',
            ),
          ),
          'UserData?': type(UserDataSchema).and(
            type('unknown').describe(
              'The Base64-encoded user data to make available to the instance.',
            ),
          ),
        }).describe('Describes the launch specification for VM import.'),
        Platform: "'Windows'",
        Action: "'ImportInstance'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportInstance: t.procedure
    .input(type({ Action: "'ImportInstance'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
