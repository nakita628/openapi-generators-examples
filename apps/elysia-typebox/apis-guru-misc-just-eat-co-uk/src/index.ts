import { Elysia } from 'elysia'
import { acceptanceRequested } from './modules/acceptanceRequested'
import { attemptedDeliveryQueryResolved } from './modules/attemptedDeliveryQueryResolved'
import { checkout } from './modules/checkout'
import { consumers } from './modules/consumers'
import { deliveryFailed } from './modules/deliveryFailed'
import { deliveryFees } from './modules/deliveryFees'
import { delivery } from './modules/delivery'
import { driverAssignedToDelivery } from './modules/driverAssignedToDelivery'
import { driverAtDeliveryAddress } from './modules/driverAtDeliveryAddress'
import { driverAtRestaurant } from './modules/driverAtRestaurant'
import { driverHasDeliveredOrder } from './modules/driverHasDeliveredOrder'
import { driverLocation } from './modules/driverLocation'
import { driverOnTheirWayToDeliveryAddress } from './modules/driverOnTheirWayToDeliveryAddress'
import { lateOrderCompensationQuery } from './modules/lateOrderCompensationQuery'
import { lateOrderQuery } from './modules/lateOrderQuery'
import { menuIngestionComplete } from './modules/menuIngestionComplete'
import { orderAccepted } from './modules/orderAccepted'
import { orderCancelled } from './modules/orderCancelled'
import { orderEligibleForRestaurantCompensation } from './modules/orderEligibleForRestaurantCompensation'
import { orderIsReadyForPickup } from './modules/orderIsReadyForPickup'
import { orderReadyForPreparationAsync } from './modules/orderReadyForPreparationAsync'
import { orderReadyForPreparationSync } from './modules/orderReadyForPreparationSync'
import { orderRejected } from './modules/orderRejected'
import { orderRequiresDeliveryAcceptance } from './modules/orderRequiresDeliveryAcceptance'
import { orderTimeUpdated } from './modules/orderTimeUpdated'
import { orders } from './modules/orders'
import { redeliveryRequested } from './modules/redeliveryRequested'
import { restaurantOfflineStatus } from './modules/restaurantOfflineStatus'
import { restaurantOnlineStatus } from './modules/restaurantOnlineStatus'
import { restaurants } from './modules/restaurants'
import { search } from './modules/search'
import { sendToPosFailed } from './modules/sendToPosFailed'
import { v1 } from './modules/v1'

export const app = new Elysia()
  .use(acceptanceRequested)
  .use(attemptedDeliveryQueryResolved)
  .use(checkout)
  .use(consumers)
  .use(deliveryFailed)
  .use(deliveryFees)
  .use(delivery)
  .use(driverAssignedToDelivery)
  .use(driverAtDeliveryAddress)
  .use(driverAtRestaurant)
  .use(driverHasDeliveredOrder)
  .use(driverLocation)
  .use(driverOnTheirWayToDeliveryAddress)
  .use(lateOrderCompensationQuery)
  .use(lateOrderQuery)
  .use(menuIngestionComplete)
  .use(orderAccepted)
  .use(orderCancelled)
  .use(orderEligibleForRestaurantCompensation)
  .use(orderIsReadyForPickup)
  .use(orderReadyForPreparationAsync)
  .use(orderReadyForPreparationSync)
  .use(orderRejected)
  .use(orderRequiresDeliveryAcceptance)
  .use(orderTimeUpdated)
  .use(orders)
  .use(redeliveryRequested)
  .use(restaurantOfflineStatus)
  .use(restaurantOnlineStatus)
  .use(restaurants)
  .use(search)
  .use(sendToPosFailed)
  .use(v1)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
