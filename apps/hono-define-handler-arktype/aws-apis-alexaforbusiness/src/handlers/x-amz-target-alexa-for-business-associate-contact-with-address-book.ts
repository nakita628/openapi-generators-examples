import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessAssociateContactWithAddressBookHandler } from '../routes'

export const xAmzTargetAlexaForBusinessAssociateContactWithAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook',
  postXAmzTargetAlexaForBusinessAssociateContactWithAddressBookHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
