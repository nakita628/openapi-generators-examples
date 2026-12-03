import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmPropertyValidations202609ObjectTypeIdKey(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
) {
  return ['crm', '/crm/property-validations/2026-09/{objectTypeId}', params] as const
}

export function useGetCrmPropertyValidations202609ObjectTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPropertyValidations202609ObjectTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['property-validations']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPropertyValidations202609ObjectTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPropertyValidations202609ObjectTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['property-validations']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmPropertyValidations202609ObjectTypeIdPropertyNameKey(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
) {
  return [
    'crm',
    '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}',
    params,
    params2,
  ] as const
}

export function useGetCrmPropertyValidations202609ObjectTypeIdPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPropertyValidations202609ObjectTypeIdPropertyNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['property-validations']
          ['2026-09'](params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPropertyValidations202609ObjectTypeIdPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPropertyValidations202609ObjectTypeIdPropertyNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['property-validations']
          ['2026-09'](params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeKey(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
  >[0],
) {
  return [
    'crm',
    '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}/rule-type/{ruleType}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm)['property-validations']['2026-09']>
              >['rule-type']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm)['property-validations']['2026-09']>
              >['rule-type']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['property-validations']
          ['2026-09'](params)(params2)
          ['rule-type'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm)['property-validations']['2026-09']>
              >['rule-type']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm)['property-validations']['2026-09']>
              >['rule-type']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm['property-validations']
          ['2026-09'](params)(params2)
          ['rule-type'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeKey() {
  return [
    'crm',
    '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}/rule-type/{ruleType}',
    'PUT',
  ] as const
}

export function usePutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm)['property-validations']['2026-09']>
              >['rule-type']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['property-validations']['2026-09']>
            >['rule-type']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['property-validations']['2026-09']>
            >['rule-type']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm)['property-validations']['2026-09']>
              >['rule-type']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['property-validations']['2026-09']>
            >['rule-type']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['property-validations']['2026-09']>
            >['rule-type']
          >['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                >['rule-type']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                >['rule-type']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm['property-validations']
          ['2026-09'](params)(params2)
          ['rule-type'](params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
