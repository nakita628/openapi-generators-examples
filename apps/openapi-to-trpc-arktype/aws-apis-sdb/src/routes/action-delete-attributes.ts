import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema, DeletableAttributeSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteAttributesRouter = t.router({
  getActionDeleteAttributes: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'DeleteAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        DomainName: 'string',
        ItemName: 'string',
        'Attributes?': type(type(DeletableAttributeSchema).and('unknown')).array(),
        'Expected?': type({
          'Name?': type(StringSchema).and(
            type('unknown').describe('The name of the attribute involved in the condition.'),
          ),
          'Value?': type(StringSchema).and(
            type('unknown').describe(
              'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
            ),
          ),
          'Exists?': type(BooleanSchema).and(
            type('unknown').describe(
              'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
            ),
          ),
        }).describe(
          " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAttributes: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'DeleteAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
