import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDisassociateContactFromAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook',
  postXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
