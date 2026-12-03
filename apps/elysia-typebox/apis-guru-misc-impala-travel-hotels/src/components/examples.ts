export const BookingCreatedExampleExample = {
  value: {
    bookedRooms: [
      {
        adults: 1,
        notes: { fromGuest: 'Please add an extra bed to this room', fromSeller: '' },
        rate: {
          cancellationPolicies: [
            {
              end: '2020-12-17 23:59:59.999',
              fee: {
                count: 100,
                price: { amount: 9500, currency: { code: 'EUR' } },
                type: 'PERCENTAGE',
              },
              formatted: 'Non-refundable after October 19, 2021 00:00',
              start: '2020-12-15 23:59:59.999',
            },
          ],
          components: [{ formatted: 'Breakfast', includedInRate: true, type: 'BREAKFAST' }],
          end: '2021-11-23',
          hotelAgreement: null,
          maxOccupancy: 2,
          rateId: 'i8fIZ277SPDq4UohuxAft5Sr29UhMvyc0VypRxLiRFLoTk0XHmEbgSQ',
          retailRate: {
            taxesAndFees: { includedInRate: [], payAtHotel: [] },
            total: { amount: 9500, currency: { code: 'EUR' } },
          },
          sellerCommissionPercentage: 9.5,
          start: '2021-11-20',
        },
        roomType: { name: 'Penthouse Suite', roomTypeId: 'd5b192ce-c45f-46da-abf5-3880b429b7cc' },
        sellerToImpalaPayment: { amount: 9500, currency: { code: 'EUR' } },
      },
    ],
    bookingId: 'IM-0199-00000103',
    cancellation: {
      fee: { count: 100, price: { amount: 9500, currency: { code: 'EUR' } }, type: 'PERCENTAGE' },
    },
    contact: {
      contactId: '3c8aa2ff-5e5e-4f23-bcfc-9036ba818a84',
      email: 'jocelin.carreon.crespo@example.com',
      firstName: 'Jocelín',
      lastName: 'Carreón Sample',
    },
    createdAt: '2020-10-20T12:38:22Z',
    end: '2020-10-24',
    hotel: {
      address: {
        city: 'Impalaland',
        country: 'GBR',
        countryName: 'United Kingdom',
        line1: '12 Sample Avenue',
        line2: 'string',
        postalCode: '12345',
        region: 'string',
      },
      hotelId: '60a06628-2c71-44bf-9685-efbd2df4179e',
      href: '/v1/hotels/60a06628-2c71-44bf-9685-efbd2df4179e',
      images: [
        {
          altText: 'A photo of an object',
          height: 4000,
          url: 'https://cdn.impala.travel/ckhlsuxbb000b3b666rr9ussq.jpg',
          width: 4000,
        },
      ],
      location: { latitude: 58.386186, longitude: -9.952549 },
      name: 'Impala Minimalist Palace',
      starRating: 2.5,
    },
    hotelConfirmationCode: '04M3995',
    notes: { fromGuest: 'I am travelling with my family', fromSeller: '' },
    paymentBearerToken: null,
    start: '2020-10-21',
    status: 'ACCEPTED',
    updatedAt: '2020-10-22T20:12:33Z',
  },
} as const

export const BookingCreatedExampleWithPaymentBearerTokenExample = {
  value: {
    bookedRooms: [
      {
        adults: 1,
        notes: { fromGuest: 'Please add an extra bed to this room', fromSeller: '' },
        rate: {
          cancellationPolicies: [
            {
              end: '2020-12-17 23:59:59.999',
              fee: {
                count: 100,
                price: { amount: 9500, currency: { code: 'EUR' } },
                type: 'PERCENTAGE',
              },
              formatted: 'Non-refundable after October 19, 2021 00:00',
              start: '2020-12-15 23:59:59.999',
            },
          ],
          components: [{ formatted: 'Breakfast', includedInRate: true, type: 'BREAKFAST' }],
          end: '2021-11-23',
          hotelAgreement: null,
          maxOccupancy: 2,
          rateId: 'i8fIZ277SPDq4UohuxAft5Sr29UhMvyc0VypRxLiRFLoTk0XHmEbgSQ',
          retailRate: {
            taxesAndFees: { includedInRate: [], payAtHotel: [] },
            total: { amount: 9500, currency: { code: 'EUR' } },
          },
          sellerCommissionPercentage: 9.5,
          start: '2021-11-20',
        },
        roomType: { name: 'Penthouse Suite', roomTypeId: 'd5b192ce-c45f-46da-abf5-3880b429b7cc' },
        sellerToImpalaPayment: { amount: 9500, currency: { code: 'EUR' } },
      },
    ],
    bookingId: 'IM-0199-00000103',
    cancellation: {
      fee: { count: 100, price: { amount: 9500, currency: { code: 'EUR' } }, type: 'PERCENTAGE' },
    },
    contact: {
      contactId: '3c8aa2ff-5e5e-4f23-bcfc-9036ba818a84',
      email: 'jocelin.carreon.crespo@example.com',
      firstName: 'Jocelín',
      lastName: 'Carreón Sample',
    },
    createdAt: '2020-10-20T12:38:22Z',
    end: '2020-10-24',
    hotel: {
      address: {
        city: 'Impalaland',
        country: 'GBR',
        countryName: 'United Kingdom',
        line1: '12 Sample Avenue',
        line2: 'string',
        postalCode: '12345',
        region: 'string',
      },
      hotelId: '60a06628-2c71-44bf-9685-efbd2df4179e',
      href: '/v1/hotels/60a06628-2c71-44bf-9685-efbd2df4179e',
      images: [
        {
          altText: 'A photo of an object',
          height: 4000,
          url: 'https://cdn.impala.travel/ckhlsuxbb000b3b666rr9ussq.jpg',
          width: 4000,
        },
      ],
      location: { latitude: 58.386186, longitude: -9.952549 },
      name: 'Impala Minimalist Palace',
      starRating: 2.5,
    },
    hotelConfirmationCode: '04M3995',
    notes: { fromGuest: 'I am travelling with my family', fromSeller: '' },
    paymentBearerToken: 'xxxxx.yyyyy.zzzzz',
    start: '2020-10-21',
    status: 'ACCEPTED',
    updatedAt: '2020-10-22T20:12:33Z',
  },
} as const

export const BookingRequestWithRatePlansExampleExample = {
  value: {
    bookingContact: {
      email: 'jocelin.carreon.crespo@example.com',
      firstName: 'Jocelín',
      lastName: 'Carreón Sample',
    },
    end: '2019-08-24',
    notes: { fromGuest: 'I am travelling with my family', fromSeller: '' },
    rooms: [
      {
        adults: 2,
        notes: { fromGuest: 'Late check in.', fromSeller: '' },
        price: { amount: 10000, currency: { code: 'EUR' } },
        ratePlanId: 1,
        roomTypeId: 'f8a87c56-6e89-4086-9a4b-b43616688904',
      },
    ],
    start: '2019-08-24',
  },
} as const

export const BookingUpdateRequestWithRatePlansExampleExample = {
  value: {
    bookingContact: {
      email: 'jocelin.carreon.crespo@example.com',
      firstName: 'Jocelín',
      lastName: 'Carreón Sample',
    },
    end: '2019-08-24',
    rooms: [
      {
        adults: 2,
        notes: { fromGuest: 'Late check in.', fromSeller: '' },
        price: { amount: 10000, currency: { code: 'EUR' } },
        ratePlanId: 1,
        roomTypeId: 'f8a87c56-6e89-4086-9a4b-b43616688904',
      },
    ],
    start: '2019-08-24',
    updateBookingVersionAtTimestamp: '2023-12-20T11:01:30.745Z',
  },
} as const

export const CancelledBookingExample = {
  value: {
    bookedRooms: [
      {
        adults: 1,
        cancellationPolicies: [
          {
            end: '2020-12-17 23:59:59.999',
            fee: {
              count: 100,
              price: { amount: 9500, currency: { code: 'EUR' } },
              type: 'PERCENTAGE',
            },
            formatted: 'Non-refundable after October 19, 2021 00:00',
            start: '2020-12-15 23:59:59.999',
          },
        ],
        notes: { fromGuest: 'Please add an extra bed to this room', fromSeller: '' },
        rate: {
          cancellationPolicies: [
            {
              end: '2020-12-17 23:59:59.999',
              fee: {
                count: 100,
                price: { amount: 9500, currency: { code: 'EUR' } },
                type: 'PERCENTAGE',
              },
              formatted: 'Non-refundable after October 19, 2021 00:00',
              start: '2020-12-15 23:59:59.999',
            },
          ],
          components: [{ formatted: 'Breakfast', includedInRate: true, type: 'BREAKFAST' }],
          end: '2021-11-23',
          hotelAgreement: null,
          maxOccupancy: 2,
          rateId: 'i8fIZ277SPDq4UohuxAft5Sr29UhMvyc0VypRxLiRFLoTk0XHmEbgSQ',
          retailRate: {
            taxesAndFees: {
              includedInRate: [
                {
                  category: 'VAT',
                  charge: { amount: 9500, currency: { code: 'EUR' } },
                  formatted: '10% VAT',
                },
              ],
              payAtHotel: [
                {
                  category: 'VAT',
                  charge: { amount: 9500, currency: { code: 'EUR' } },
                  formatted: '10% VAT',
                },
              ],
            },
            total: { amount: 9500, currency: { code: 'EUR' } },
          },
          sellerCommissionPercentage: 9.5,
          start: '2021-11-20',
        },
        roomType: { name: 'Penthouse Suite', roomTypeId: 'd5b192ce-c45f-46da-abf5-3880b429b7cc' },
        sellerToImpalaPayment: { amount: 9500, currency: { code: 'EUR' } },
      },
    ],
    bookingId: 'IM-0199-00000103',
    cancellation: {
      fee: { count: 100, price: { amount: 9500, currency: { code: 'EUR' } }, type: 'PERCENTAGE' },
    },
    contact: {
      contactId: '3c8aa2ff-5e5e-4f23-bcfc-9036ba818a84',
      email: 'jocelin.carreon.crespo@example.com',
      firstName: 'Jocelín',
      lastName: 'Carreón Sample',
    },
    createdAt: '2020-10-20T12:38:22Z',
    end: '2020-10-24',
    hotel: {
      address: {
        city: 'Impalaland',
        country: 'GBR',
        countryName: 'United Kingdom',
        line1: '12 Sample Avenue',
        line2: 'string',
        postalCode: '12345',
        region: 'string',
      },
      hotelId: '60a06628-2c71-44bf-9685-efbd2df4179e',
      href: '/v1/hotels/60a06628-2c71-44bf-9685-efbd2df4179e',
      images: [
        {
          altText: 'A photo of an object',
          height: 4000,
          url: 'https://cdn.impala.travel/ckhlsuxbb000b3b666rr9ussq.jpg',
          width: 4000,
        },
      ],
      location: { latitude: 58.386186, longitude: -9.952549 },
      name: 'Impala Minimalist Palace',
      starRating: 2.5,
    },
    hotelConfirmationCode: '04M3995',
    notes: { fromGuest: 'I am travelling with my family', fromSeller: '' },
    start: '2020-10-21',
    status: 'CANCELLED',
    updatedAt: '2020-10-22T20:12:33Z',
  },
} as const

export const ExampleHotelExample = {
  value: {
    address: {
      city: 'Impalaland',
      country: 'GBR',
      countryName: 'United Kingdom of Great Britain and Northern Ireland',
      line1: '456 Impala Street',
      line2: null,
      postalCode: '0987-654',
      region: 'Impalaland Beach',
    },
    amenities: [
      { code: 5, formatted: 'Air conditioning' },
      { code: 7, formatted: 'ATM/Cash machine' },
      { code: 8, formatted: 'Baby sitting' },
      { code: 9, formatted: 'BBQ/Picnic area' },
      { code: 14, formatted: 'Business library' },
      { code: 16, formatted: 'Casino' },
      { code: 22, formatted: 'Concierge desk' },
    ],
    checkIn: { from: '15:00' },
    checkOut: { to: '12:00' },
    contractable: true,
    createdAt: '2020-12-18T13:29:22.865Z',
    currency: 'GBP',
    description: {
      short:
        'This fictional example hotel allows you to experience all the content, rates and features the Impala platform (https://impala.travel) has to offer. Testing with this hotel allows you to experience the full breadth of functionality and rate options hotels might offer on Impala – and to ensure your app displays everything correctly.',
    },
    emails: ['mail@impala-all-avaialable-resort.hotel'],
    externalUrls: [
      { name: 'BOOKING.COM', url: 'https://www.booking.com/hotel/im/impala' },
      { name: 'HOTELS.COM', url: 'https://uk.hotels.com/imp123456/' },
    ],
    hotelId: '0e25533a-2db2-4894-9db1-4c1ff92d798c',
    images: [
      {
        altText: null,
        height: 1536,
        isHeroImage: true,
        url: 'https://cdn.impala.travel/properties/ckiuattho00013e6ar0tiilgt.jpg',
        width: 2884,
      },
      {
        altText: null,
        height: 2461,
        isHeroImage: false,
        url: 'https://cdn.impala.travel/properties/ckiuavcvm00023e6aordygdiy.jpg',
        width: 3072,
      },
      {
        altText: null,
        height: 3640,
        isHeroImage: false,
        url: 'https://cdn.impala.travel/properties/ckiuavvr100033e6ajep6w5dl.jpg',
        width: 2912,
      },
      {
        altText: null,
        height: 2848,
        isHeroImage: false,
        url: 'https://cdn.impala.travel/properties/ckiuawdeo00043e6ajyqc70nm.jpg',
        width: 4288,
      },
      {
        altText: null,
        height: 3072,
        isHeroImage: false,
        url: 'https://cdn.impala.travel/properties/ckiuawt9y00053e6a76l0qgqe.jpg',
        width: 4608,
      },
    ],
    location: { latitude: 58.386186, longitude: -9.952549 },
    name: 'Impala All-Inclusive Always Available Resort (Example Hotel)',
    phoneNumbers: ['+48789789789'],
    roomCount: 200,
    roomTypes: [
      {
        amenities: [
          { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
          { code: 15, formatted: 'Bath or Shower' },
          { code: 28, formatted: 'Desk' },
          { code: 50, formatted: 'Hairdryer' },
          { code: 69, formatted: 'Minibar' },
          { code: 85, formatted: 'Private bathroom' },
          { code: 123, formatted: 'Wireless internet connection' },
          { code: 144, formatted: 'Soundproofed room' },
          { code: 210, formatted: 'Satellite television' },
          { code: 228, formatted: 'Slippers' },
        ],
        description:
          'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
        images: [
          {
            altText: null,
            height: 3255,
            url: 'https://cdn.impala.travel/area-types/ckiub6h8c00093e6ag7kufw24.jpg',
            width: 4890,
          },
        ],
        maxOccupancy: 1,
        name: 'Single Room',
        rates: [
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 10500, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.718',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            notes: { fromGuest: '', fromSeller: '' },
            rateId: 'b0e2ec0fa2ae1b3697f467393558a69a:474f39c17490c46b4e622da1bffbd5c1',
            ratePlanId: 7,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 10500, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.718',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 12600, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '17b005e4c35575b654171d4589191b5d:bd277330e925805cad8686093554efe5',
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 12600, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 9975, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.718',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '058e478777fe3b4248670c6d6be3722c:06bbe6754161b5991e02e51849c6ae83',
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 9975, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.718',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 11970, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '38143de2077774891c4f136d86ce817a:7fa93ac18e3851dec34dead83648148f',
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 11970, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
        ],
        roomTypeId: '7b4e914f-0551-4fdc-b349-db3c32c5afed',
      },
      {
        amenities: [
          { code: 228, formatted: 'Slippers' },
          { code: 144, formatted: 'Soundproofed room' },
          { code: 210, formatted: 'Satellite television' },
          { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
          { code: 15, formatted: 'Bath or Shower' },
          { code: 28, formatted: 'Desk' },
          { code: 50, formatted: 'Hairdryer' },
          { code: 69, formatted: 'Minibar' },
          { code: 85, formatted: 'Private bathroom' },
          { code: 123, formatted: 'Wireless internet connection' },
        ],
        description:
          'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
        images: [
          {
            altText: null,
            height: 3024,
            url: 'https://cdn.impala.travel/area-types/ckiub0igb00063e6am6q2b0w3.jpg',
            width: 4032,
          },
        ],
        maxOccupancy: 2,
        name: 'Junior Suite',
        rates: [
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 31500, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: 'b815b95a5b6a847b7b0c09c1a9ea5827:77a228b50273fad2c224468c91739c3c',
            ratePlanId: 5,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 31500, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 28875, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: 'bcd9e5f11c6e747374d63d635b6f2d07:f5d244b004c18e3fef40606f83b72e76',
            ratePlanId: 1,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 28875, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 29925, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: 'e3d5af44011974bf705e792735778b44:88853f3b36a97a6adf8009d97102ad79',
            ratePlanId: 1,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 29925, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 27431, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '5c0db8cb17c9e5316b2a62bda48f1dd4:39b27339fc838dfbfc48216e22a8ce44',
            ratePlanId: 1,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 27431, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
        ],
        roomTypeId: '280b6f5a-c645-44c0-a63d-03f1d7bc3d55',
      },
      {
        amenities: [
          { code: 2, formatted: 'Air conditioning' },
          { code: 228, formatted: 'Slippers' },
          { code: 210, formatted: 'Satellite television' },
          { code: 144, formatted: 'Soundproofed room' },
          { code: 123, formatted: 'Wireless internet connection' },
          { code: 85, formatted: 'Private bathroom' },
          { code: 69, formatted: 'Minibar' },
          { code: 50, formatted: 'Hairdryer' },
          { code: 28, formatted: 'Desk' },
          { code: 15, formatted: 'Bath or Shower' },
          { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
        ],
        description:
          'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
        images: [
          {
            altText: null,
            height: 6000,
            url: 'https://cdn.impala.travel/area-types/ckiub4vym00083e6amqnt3a6u.jpg',
            width: 4000,
          },
        ],
        maxOccupancy: 2,
        name: 'Double Room',
        rates: [
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 14700, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.719',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '470a4b225742d213e9182a8ca650fe61:7b5f9d774a96e402438537b1e73fcfe5',
            ratePlanId: 1,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 14700, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 15750, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '19ba73ba97cda6d3febfe533acc25ba1:338e5ff8073767a23fdf0edc4cec1892',
            ratePlanId: 3,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 15750, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.719',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 16800, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: 'e7df0bcb2d335124b609ad188b1c364d:7bee69f1eafb714cadcbd90bd06cf66d',
            ratePlanId: 5,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 16800, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 13650, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.719',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '2463f0474c058652951adbefd3bc8ff2:f2873919bedce820524ded4e2947e9b5',
            ratePlanId: 6,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 13650, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 13965, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.719',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '022166b0c439dc27b83a96be5e561d97:fc7b648edf136c63b7114a2d13bfc02d',
            ratePlanId: 7,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 13965, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 14962, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '35a9baa5068ba59163e930b14af4949b:bf061e368daac6ac9d57172d91f01f1b',
            ratePlanId: 1,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 14962, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 15960, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: 'caf9b66563911b0e1525debcd9cf0ada:6fa29977e8403d97cfca5f6dcd6da6eb',
            ratePlanId: 3,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 15960, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 12967, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.720',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '891394f48e8ab2f406f4a9087c840768:933a218d184e74c5a67a59a649f4285f',
            ratePlanId: 3,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 12967, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
        ],
        roomTypeId: '8cb8ce9e-221a-4220-a358-35b6852fb359',
      },
      {
        amenities: [
          { code: 228, formatted: 'Slippers' },
          { code: 144, formatted: 'Soundproofed room' },
          { code: 123, formatted: 'Wireless internet connection' },
          { code: 85, formatted: 'Private bathroom' },
          { code: 69, formatted: 'Minibar' },
          { code: 50, formatted: 'Hairdryer' },
          { code: 28, formatted: 'Desk' },
          { code: 15, formatted: 'Bath or Shower' },
          { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
        ],
        description:
          'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
        images: [
          {
            altText: null,
            height: 4480,
            url: 'https://cdn.impala.travel/area-types/ckiub3dw100073e6alkifv3ok.jpg',
            width: 6720,
          },
        ],
        maxOccupancy: 4,
        name: 'Presidential Suite',
        rates: [
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 47250, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '42efaad56d0f614f5cc65e0c5c30669f:1866b6b4e0b2ca054a68ee58565fc6e9',
            ratePlanId: 1,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 47250, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 42000, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.720',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '2fb14f477f41541d5598b61aab21f1b4:afc6e4cfb689d05fd17e9780be16af9d',
            ratePlanId: 2,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 42000, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 44625, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '896624e8d1733cf9f533d58080b0f217:f77b2b8805413ec948c3f609eb241c33',
            ratePlanId: 3,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 44625, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 39900, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.720',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '0fc4232f1726473c3f12c99849262e84:3fca5c554e779783c73a5ea293da831f',
            ratePlanId: 7,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 39900, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 10,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 44887, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '1471020e7f634138b7088a081e45231a:15006e156c471ef4a22d38fee7f84c68',
            ratePlanId: 8,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 44887, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 39900, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.720',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 2,
            rateId: '23888f2637881fed0fb1253d2ebeace6:a844bb82cab7f71f0514a7d458dfec99',
            ratePlanId: 22,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 39900, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                end: '2021-06-28 23:59:59.999',
                fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                formatted: 'Fully refundable until June 28, 2021 23:59',
                start: '2021-03-11 00:23:35.720',
              },
              {
                fee: {
                  count: 100,
                  price: { amount: 42393, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after June 29, 2021 00:00',
                start: '2021-06-29 00:00:00.000',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: 'bacf1877347d8936da6ea4b9609f2e06:3b8938ba186b5788dae45a868d1a5228',
            ratePlanId: 19,
            retailRate: {
              deal: { conditions: [], dealId: 'D3', discount: { count: 5, type: 'PERCENTAGE' } },
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 42393, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
          {
            cancellationPolicies: [
              {
                fee: {
                  count: 100,
                  price: { amount: 37905, currency: { code: 'EUR' } },
                  type: 'PERCENTAGE',
                },
                formatted: 'Non-refundable after March 11, 2021 00:23',
                start: '2021-03-11 00:23:35.720',
              },
            ],
            components: [],
            end: '2021-07-02',
            hotelAgreement: null,
            maxOccupancy: 1,
            rateId: '7f1f053b76157a70e19cade3e38fd763:8f82c19071c9f4d12f5bdf92e181c140',
            ratePlanId: 7,
            retailRate: {
              taxesAndFees: { includedInRate: [], payAtHotel: [] },
              total: { amount: 37905, currency: { code: 'EUR' } },
            },
            sellerCommissionPercentage: 15,
            start: '2021-07-01',
          },
        ],
        roomTypeId: '1bd16eed-e10f-47f6-8f28-67c40deb4f3b',
      },
    ],
    starRating: 5,
    termsAndConditions: '',
    updatedAt: '2021-02-17T09:07:41.615Z',
    websiteUrl: 'https://impala-all-avaialable-resort.hotel/',
  },
} as const

export const ExampleHotelsExample = {
  value: {
    data: [
      {
        address: {
          city: 'Impalaland',
          country: 'GBR',
          countryName: 'United Kingdom of Great Britain and Northern Ireland',
          line1: '456 Impala Street',
          line2: null,
          postalCode: '0987-654',
          region: 'Impalaland Beach',
        },
        amenities: [
          { code: 5, formatted: 'Air conditioning' },
          { code: 7, formatted: 'ATM/Cash machine' },
          { code: 8, formatted: 'Baby sitting' },
          { code: 9, formatted: 'BBQ/Picnic area' },
          { code: 14, formatted: 'Business library' },
          { code: 16, formatted: 'Casino' },
          { code: 22, formatted: 'Concierge desk' },
        ],
        checkIn: { from: '15:00' },
        checkOut: { to: '12:00' },
        contractable: true,
        createdAt: '2020-12-18T13:29:22.865Z',
        currency: 'GBP',
        description: {
          short:
            'This fictional example hotel allows you to experience all the content, rates and features the Impala platform (https://impala.travel) has to offer. Testing with this hotel allows you to experience the full breadth of functionality and rate options hotels might offer on Impala – and to ensure your app displays everything correctly.',
        },
        emails: ['mail@impala-all-avaialable-resort.hotel'],
        externalUrls: [
          { name: 'BOOKING.COM', url: 'https://www.booking.com/hotel/im/impala' },
          { name: 'HOTELS.COM', url: 'https://uk.hotels.com/imp123456/' },
        ],
        hotelId: '0e25533a-2db2-4894-9db1-4c1ff92d798c',
        images: [
          {
            altText: null,
            height: 1536,
            isHeroImage: true,
            url: 'https://cdn.impala.travel/properties/ckiuattho00013e6ar0tiilgt.jpg',
            width: 2884,
          },
          {
            altText: null,
            height: 2461,
            isHeroImage: false,
            url: 'https://cdn.impala.travel/properties/ckiuavcvm00023e6aordygdiy.jpg',
            width: 3072,
          },
          {
            altText: null,
            height: 3640,
            isHeroImage: false,
            url: 'https://cdn.impala.travel/properties/ckiuavvr100033e6ajep6w5dl.jpg',
            width: 2912,
          },
          {
            altText: null,
            height: 2848,
            isHeroImage: false,
            url: 'https://cdn.impala.travel/properties/ckiuawdeo00043e6ajyqc70nm.jpg',
            width: 4288,
          },
          {
            altText: null,
            height: 3072,
            isHeroImage: false,
            url: 'https://cdn.impala.travel/properties/ckiuawt9y00053e6a76l0qgqe.jpg',
            width: 4608,
          },
        ],
        location: { latitude: 58.386186, longitude: -9.952549 },
        name: 'Impala All-Inclusive Always Available Resort (Example Hotel)',
        phoneNumbers: ['+48789789789'],
        roomCount: 200,
        roomTypes: [
          {
            amenities: [
              { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
              { code: 15, formatted: 'Bath or Shower' },
              { code: 28, formatted: 'Desk' },
              { code: 50, formatted: 'Hairdryer' },
              { code: 69, formatted: 'Minibar' },
              { code: 85, formatted: 'Private bathroom' },
              { code: 123, formatted: 'Wireless internet connection' },
              { code: 144, formatted: 'Soundproofed room' },
              { code: 210, formatted: 'Satellite television' },
              { code: 228, formatted: 'Slippers' },
            ],
            description:
              'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
            images: [
              {
                altText: null,
                height: 3255,
                url: 'https://cdn.impala.travel/area-types/ckiub6h8c00093e6ag7kufw24.jpg',
                width: 4890,
              },
            ],
            maxOccupancy: 1,
            name: 'Single Room',
            rates: [
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 10500, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.718',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: 'b0e2ec0fa2ae1b3697f467393558a69a:474f39c17490c46b4e622da1bffbd5c1',
                ratePlanId: 1,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 10500, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.718',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 12600, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '17b005e4c35575b654171d4589191b5d:bd277330e925805cad8686093554efe5',
                ratePlanId: 2,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 12600, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 9975, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.718',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '058e478777fe3b4248670c6d6be3722c:06bbe6754161b5991e02e51849c6ae83',
                ratePlanId: 3,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 9975, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.718',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 11970, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '38143de2077774891c4f136d86ce817a:7fa93ac18e3851dec34dead83648148f',
                ratePlanId: 4,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 11970, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
            ],
            roomTypeId: '7b4e914f-0551-4fdc-b349-db3c32c5afed',
          },
          {
            amenities: [
              { code: 228, formatted: 'Slippers' },
              { code: 144, formatted: 'Soundproofed room' },
              { code: 210, formatted: 'Satellite television' },
              { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
              { code: 15, formatted: 'Bath or Shower' },
              { code: 28, formatted: 'Desk' },
              { code: 50, formatted: 'Hairdryer' },
              { code: 69, formatted: 'Minibar' },
              { code: 85, formatted: 'Private bathroom' },
              { code: 123, formatted: 'Wireless internet connection' },
            ],
            description:
              'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
            images: [
              {
                altText: null,
                height: 3024,
                url: 'https://cdn.impala.travel/area-types/ckiub0igb00063e6am6q2b0w3.jpg',
                width: 4032,
              },
            ],
            maxOccupancy: 2,
            name: 'Junior Suite',
            rates: [
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 31500, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: 'b815b95a5b6a847b7b0c09c1a9ea5827:77a228b50273fad2c224468c91739c3c',
                ratePlanId: 1,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 31500, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 28875, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: 'bcd9e5f11c6e747374d63d635b6f2d07:f5d244b004c18e3fef40606f83b72e76',
                ratePlanId: 22,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 28875, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 29925, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: 'e3d5af44011974bf705e792735778b44:88853f3b36a97a6adf8009d97102ad79',
                ratePlanId: 11,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 29925, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 27431, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '5c0db8cb17c9e5316b2a62bda48f1dd4:39b27339fc838dfbfc48216e22a8ce44',
                ratePlanId: 19,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 27431, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
            ],
            roomTypeId: '280b6f5a-c645-44c0-a63d-03f1d7bc3d55',
          },
          {
            amenities: [
              { code: 2, formatted: 'Air conditioning' },
              { code: 228, formatted: 'Slippers' },
              { code: 210, formatted: 'Satellite television' },
              { code: 144, formatted: 'Soundproofed room' },
              { code: 123, formatted: 'Wireless internet connection' },
              { code: 85, formatted: 'Private bathroom' },
              { code: 69, formatted: 'Minibar' },
              { code: 50, formatted: 'Hairdryer' },
              { code: 28, formatted: 'Desk' },
              { code: 15, formatted: 'Bath or Shower' },
              { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
            ],
            description:
              'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
            images: [
              {
                altText: null,
                height: 6000,
                url: 'https://cdn.impala.travel/area-types/ckiub4vym00083e6amqnt3a6u.jpg',
                width: 4000,
              },
            ],
            maxOccupancy: 2,
            name: 'Double Room',
            rates: [
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 14700, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.719',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '470a4b225742d213e9182a8ca650fe61:7b5f9d774a96e402438537b1e73fcfe5',
                ratePlanId: 1,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 14700, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 15750, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '19ba73ba97cda6d3febfe533acc25ba1:338e5ff8073767a23fdf0edc4cec1892',
                ratePlanId: 2,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 15750, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.719',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 16800, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: 'e7df0bcb2d335124b609ad188b1c364d:7bee69f1eafb714cadcbd90bd06cf66d',
                ratePlanId: 3,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 16800, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 13650, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.719',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '2463f0474c058652951adbefd3bc8ff2:f2873919bedce820524ded4e2947e9b5',
                ratePlanId: 22,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 13650, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 13965, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.719',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '022166b0c439dc27b83a96be5e561d97:fc7b648edf136c63b7114a2d13bfc02d',
                ratePlanId: 23,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 13965, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 14962, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '35a9baa5068ba59163e930b14af4949b:bf061e368daac6ac9d57172d91f01f1b',
                ratePlanId: 9,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 14962, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 15960, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: 'caf9b66563911b0e1525debcd9cf0ada:6fa29977e8403d97cfca5f6dcd6da6eb',
                ratePlanId: 11,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 15960, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 12967, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.720',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '891394f48e8ab2f406f4a9087c840768:933a218d184e74c5a67a59a649f4285f',
                ratePlanId: 4,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 12967, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
            ],
            roomTypeId: '8cb8ce9e-221a-4220-a358-35b6852fb359',
          },
          {
            amenities: [
              { code: 228, formatted: 'Slippers' },
              { code: 144, formatted: 'Soundproofed room' },
              { code: 123, formatted: 'Wireless internet connection' },
              { code: 85, formatted: 'Private bathroom' },
              { code: 69, formatted: 'Minibar' },
              { code: 50, formatted: 'Hairdryer' },
              { code: 28, formatted: 'Desk' },
              { code: 15, formatted: 'Bath or Shower' },
              { code: 11, formatted: 'Bathroom amenities (free toiletries)' },
            ],
            description:
              'This is a fictional example room type that you can use to test all the features you might encounter on any hotel available on the Impala platform on the Impala platform (https://impala.travel). Testing with this room type means your app or site will be able to handle any values that you might find on Impala.',
            images: [
              {
                altText: null,
                height: 4480,
                url: 'https://cdn.impala.travel/area-types/ckiub3dw100073e6alkifv3ok.jpg',
                width: 6720,
              },
            ],
            maxOccupancy: 4,
            name: 'Presidential Suite',
            rates: [
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 47250, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '42efaad56d0f614f5cc65e0c5c30669f:1866b6b4e0b2ca054a68ee58565fc6e9',
                ratePlanId: 3,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 47250, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 42000, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.720',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '2fb14f477f41541d5598b61aab21f1b4:afc6e4cfb689d05fd17e9780be16af9d',
                ratePlanId: 2,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 42000, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 44625, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '896624e8d1733cf9f533d58080b0f217:f77b2b8805413ec948c3f609eb241c33',
                ratePlanId: 4,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 44625, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 39900, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.720',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '0fc4232f1726473c3f12c99849262e84:3fca5c554e779783c73a5ea293da831f',
                ratePlanId: 5,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 39900, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 10,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 44887, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '1471020e7f634138b7088a081e45231a:15006e156c471ef4a22d38fee7f84c68',
                ratePlanId: 22,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 44887, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 39900, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.720',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 2,
                rateId: '23888f2637881fed0fb1253d2ebeace6:a844bb82cab7f71f0514a7d458dfec99',
                ratePlanId: 7,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 39900, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    end: '2021-06-28 23:59:59.999',
                    fee: { price: { amount: 0, currency: { code: 'EUR' } }, type: 'NONE' },
                    formatted: 'Fully refundable until June 28, 2021 23:59',
                    start: '2021-03-11 00:23:35.720',
                  },
                  {
                    fee: {
                      count: 100,
                      price: { amount: 42393, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after June 29, 2021 00:00',
                    start: '2021-06-29 00:00:00.000',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: 'bacf1877347d8936da6ea4b9609f2e06:3b8938ba186b5788dae45a868d1a5228',
                ratePlanId: 9,
                retailRate: {
                  deal: {
                    conditions: [],
                    dealId: 'D3',
                    discount: { count: 5, type: 'PERCENTAGE' },
                  },
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 42393, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
              {
                cancellationPolicies: [
                  {
                    fee: {
                      count: 100,
                      price: { amount: 37905, currency: { code: 'EUR' } },
                      type: 'PERCENTAGE',
                    },
                    formatted: 'Non-refundable after March 11, 2021 00:23',
                    start: '2021-03-11 00:23:35.720',
                  },
                ],
                components: [],
                end: '2021-07-02',
                hotelAgreement: null,
                maxOccupancy: 1,
                rateId: '7f1f053b76157a70e19cade3e38fd763:8f82c19071c9f4d12f5bdf92e181c140',
                ratePlanId: 8,
                retailRate: {
                  taxesAndFees: { includedInRate: [], payAtHotel: [] },
                  total: { amount: 37905, currency: { code: 'EUR' } },
                },
                sellerCommissionPercentage: 15,
                start: '2021-07-01',
              },
            ],
            roomTypeId: '1bd16eed-e10f-47f6-8f28-67c40deb4f3b',
          },
        ],
        starRating: 5,
        termsAndConditions: '',
        updatedAt: '2021-02-17T09:07:41.615Z',
        websiteUrl: 'https://impala-all-avaialable-resort.hotel/',
      },
    ],
  },
} as const

export const NoHotelsAvailableExample = {
  value: { data: [], pagination: { count: 0, next: null, prev: null, total: 0 } },
} as const

export const RatePlansResponseExampleExample = {
  value: {
    data: [
      {
        components: [
          { formatted: 'breakfast', includedInRate: true, type: 'BREAKFAST' },
          { formatted: 'lunch', includedInRate: false, type: 'LUNCH' },
          { formatted: 'dinner', includedInRate: false, type: 'DINNER' },
          { formatted: 'allInclusive', includedInRate: false, type: 'ALL_INCLUSIVE' },
        ],
        conditions: { cancellationDeadline: null, cancellationPolicy: 'NON_REFUNDABLE' },
        description: 'BREAKFAST,NON_REFUNDABLE',
        hotelId: '55b6ae0d-2de3-4ec4-b8b5-042a7003cd87',
        ratePlanId: 6,
        restrictions: { lengthOfStay: { min: 1 } },
        roomTypes: [
          {
            dates: [
              {
                closed: false,
                date: '2021-05-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-05-31',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-06-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-07-31',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-08-31',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-09-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-10-31',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-07',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-08',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-09',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-10',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-11',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-12',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-13',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-14',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-15',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-16',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-17',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-18',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-19',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-20',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-21',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-22',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-23',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-24',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-25',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-26',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-27',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-28',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-29',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-11-30',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-01',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-02',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-03',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-04',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-05',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
              {
                closed: false,
                date: '2021-12-06',
                rates: [
                  {
                    adults: 1,
                    retailRate: { amount: 70000, currency: { code: 'EUR' } },
                    roomsSellable: 100,
                  },
                ],
              },
            ],
            maxOccupancy: 2,
            name: 'Double Room',
            roomTypeId: 'b301f494-d11d-4f9e-9425-c3883f082078',
          },
        ],
      },
    ],
    pagination: {
      count: 1,
      next: 'https://api.impala.travel/v1/085c034a-955c-42b7-81a9-a5ec445b18c6/rate-plans?size=1&offset=1',
      prev: null,
      total: 2,
    },
  },
} as const

export const HotelNotFoundResponseExampleExample = {
  summary: 'Not found',
  value: {
    code: 'NOT_FOUND',
    message: 'Cannot find property with id 6f86fd08-5378-4ac4-a6e0-ae099d5ce512',
  },
} as const
