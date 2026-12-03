import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAssociationKey() {
  return ['association'] as const
}

export function getBioentityKey() {
  return ['bioentity'] as const
}

export function getBioentitysetKey() {
  return ['bioentityset'] as const
}

export function getCamKey() {
  return ['cam'] as const
}

export function getEvidenceKey() {
  return ['evidence'] as const
}

export function getGenomeKey() {
  return ['genome'] as const
}

export function getGraphKey() {
  return ['graph'] as const
}

export function getIdentifierKey() {
  return ['identifier'] as const
}

export function getIndividualKey() {
  return ['individual'] as const
}

export function getMartKey() {
  return ['mart'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getMmeKey() {
  return ['mme'] as const
}

export function getNlpKey() {
  return ['nlp'] as const
}

export function getOntolKey() {
  return ['ontol'] as const
}

export function getOntologyKey() {
  return ['ontology'] as const
}

export function getOwlKey() {
  return ['owl'] as const
}

export function getPairKey() {
  return ['pair'] as const
}

export function getRelationKey() {
  return ['relation'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSimKey() {
  return ['sim'] as const
}

export function getVariationKey() {
  return ['variation'] as const
}

export function getGetAssociationBetweenSubjectObjectKey(
  params: Parameters<typeof client.association.between>[0],
  params2: Parameters<ReturnType<typeof client.association.between>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.association.between>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'association',
    '/association/between/{subject}/{object}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetAssociationBetweenSubjectObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.between>[0],
  params2: Parameters<ReturnType<typeof client.association.between>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.association.between>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationBetweenSubjectObjectKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.between(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationBetweenSubjectObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.between>[0],
  params2: Parameters<ReturnType<typeof client.association.between>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.association.between>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationBetweenSubjectObjectKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.between>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.between(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationFindSubjectCategoryKey(
  params: Parameters<typeof client.association.find>[0],
  options?: Parameters<ReturnType<typeof client.association.find>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/find/{subject_category}', params, keyArgs] as const
}

export function useGetAssociationFindSubjectCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.find>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.association.find>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationFindSubjectCategoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.find(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationFindSubjectCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.find>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.association.find>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationFindSubjectCategoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.find>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.find(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationFindSubjectCategoryObjectCategoryKey(
  params: Parameters<typeof client.association.find>[0],
  params2: Parameters<ReturnType<typeof client.association.find>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.association.find>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'association',
    '/association/find/{subject_category}/{object_category}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetAssociationFindSubjectCategoryObjectCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.find>[0],
  params2: Parameters<ReturnType<typeof client.association.find>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.association.find>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationFindSubjectCategoryObjectCategoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.find(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationFindSubjectCategoryObjectCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.find>[0],
  params2: Parameters<ReturnType<typeof client.association.find>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.association.find>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationFindSubjectCategoryObjectCategoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.association.find>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.find(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationFromSubjectKey(
  params: Parameters<typeof client.association.from>[0],
  options?: Parameters<ReturnType<typeof client.association.from>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/from/{subject}', params, keyArgs] as const
}

export function useGetAssociationFromSubject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.from>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.association.from>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationFromSubjectKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.from(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationFromSubject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.from>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.association.from>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationFromSubjectKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.from>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.from(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationToObjectKey(
  params: Parameters<typeof client.association.to>[0],
  options?: Parameters<ReturnType<typeof client.association.to>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/to/{object}', params, keyArgs] as const
}

export function useGetAssociationToObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.to>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.association.to>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationToObjectKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.to(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationToObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.to>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.association.to>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationToObjectKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.to>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.to(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationTypeAssociationTypeKey(
  params: Parameters<typeof client.association.type>[0],
  options?: Parameters<ReturnType<typeof client.association.type>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['association', '/association/type/{association_type}', params, keyArgs] as const
}

export function useGetAssociationTypeAssociationType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.type>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.association.type>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationTypeAssociationTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.type(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationTypeAssociationType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association.type>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.association.type>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationTypeAssociationTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association.type>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association.type(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationIdKey(params: Parameters<typeof client.association>[0]) {
  return ['association', '/association/{id}', params] as const
}

export function useGetAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.association>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.association>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.association>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.association>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.association>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.association(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityAnatomyIdGenesKey(
  params: Parameters<typeof client.bioentity.anatomy>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/anatomy/{id}/genes', params, keyArgs] as const
}

export function useGetBioentityAnatomyIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.anatomy>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityAnatomyIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.anatomy(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityAnatomyIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.anatomy>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityAnatomyIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.anatomy(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityAnatomyIdGenesTaxidKey(
  params: Parameters<typeof client.bioentity.anatomy>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/anatomy/{id}/genes/{taxid}', params, params2, keyArgs] as const
}

export function useGetBioentityAnatomyIdGenesTaxid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.anatomy>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityAnatomyIdGenesTaxidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .anatomy(params)
          .genes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityAnatomyIdGenesTaxid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.anatomy>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.anatomy>['genes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityAnatomyIdGenesTaxidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.bioentity.anatomy>['genes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .anatomy(params)
          .genes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityCaseIdDiseasesKey(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/diseases', params, keyArgs] as const
}

export function useGetBioentityCaseIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.case>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityCaseIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.case(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityCaseIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.case>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityCaseIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.case(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityCaseIdGenotypesKey(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/genotypes', params, keyArgs] as const
}

export function useGetBioentityCaseIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.case>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityCaseIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.case(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityCaseIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.case>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityCaseIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.case(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityCaseIdModelsKey(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/models', params, keyArgs] as const
}

export function useGetBioentityCaseIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.case>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityCaseIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.case(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityCaseIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.case>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityCaseIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.case(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityCaseIdPhenotypesKey(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/phenotypes', params, keyArgs] as const
}

export function useGetBioentityCaseIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityCaseIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.case(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityCaseIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityCaseIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.case(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityCaseIdVariantsKey(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.case>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/case/{id}/variants', params, keyArgs] as const
}

export function useGetBioentityCaseIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.case>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityCaseIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.case(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityCaseIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.case>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.case>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityCaseIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.case>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.case(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityDiseaseIdCasesKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/cases', params, keyArgs] as const
}

export function useGetBioentityDiseaseIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityDiseaseIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityDiseaseIdGenesKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/genes', params, keyArgs] as const
}

export function useGetBioentityDiseaseIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityDiseaseIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityDiseaseIdGenotypesKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/genotypes', params, keyArgs] as const
}

export function useGetBioentityDiseaseIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityDiseaseIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityDiseaseIdModelsKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/models', params, keyArgs] as const
}

export function useGetBioentityDiseaseIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityDiseaseIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityDiseaseIdModelsTaxonKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.disease>['models']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/models/{taxon}', params, params2, keyArgs] as const
}

export function useGetBioentityDiseaseIdModelsTaxon<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.disease>['models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdModelsTaxonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .disease(params)
          .models(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityDiseaseIdModelsTaxon<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.disease>['models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdModelsTaxonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.bioentity.disease>['models']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .disease(params)
          .models(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityDiseaseIdPathwaysKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['pathways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/pathways', params, keyArgs] as const
}

export function useGetBioentityDiseaseIdPathways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['pathways']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdPathwaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).pathways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityDiseaseIdPathways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['pathways']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdPathwaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).pathways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityDiseaseIdPhenotypesKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/phenotypes', params, keyArgs] as const
}

export function useGetBioentityDiseaseIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityDiseaseIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityDiseaseIdPublicationsKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/publications', params, keyArgs] as const
}

export function useGetBioentityDiseaseIdPublications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .disease(params)
          .publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityDiseaseIdPublications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .disease(params)
          .publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityDiseaseIdTreatmentKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['treatment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/treatment', params, keyArgs] as const
}

export function useGetBioentityDiseaseIdTreatment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['treatment']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdTreatmentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).treatment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityDiseaseIdTreatment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['treatment']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdTreatmentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['treatment']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).treatment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityDiseaseIdVariantsKey(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.disease>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/disease/{id}/variants', params, keyArgs] as const
}

export function useGetBioentityDiseaseIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityDiseaseIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.disease>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.disease>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityDiseaseIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.disease>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.disease(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityFunctionIdKey(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}', params, keyArgs] as const
}

export function useGetBioentityFunctionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.function>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityFunctionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.function(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityFunctionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.function>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityFunctionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.function(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityFunctionIdGenesKey(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}/genes', params, keyArgs] as const
}

export function useGetBioentityFunctionIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.function>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityFunctionIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.function(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityFunctionIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.function>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityFunctionIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.function(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityFunctionIdPublicationsKey(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}/publications', params, keyArgs] as const
}

export function useGetBioentityFunctionIdPublications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.function>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityFunctionIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .function(params)
          .publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityFunctionIdPublications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.function>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityFunctionIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .function(params)
          .publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityFunctionIdTaxonsKey(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.function>['taxons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/function/{id}/taxons', params, keyArgs] as const
}

export function useGetBioentityFunctionIdTaxons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.function>['taxons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityFunctionIdTaxonsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.function(params).taxons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityFunctionIdTaxons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.function>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.function>['taxons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityFunctionIdTaxonsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.function>['taxons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.function(params).taxons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdAnatomyKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/anatomy', params, keyArgs] as const
}

export function useGetBioentityGeneIdAnatomy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdAnatomyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).anatomy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdAnatomy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdAnatomyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['anatomy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).anatomy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdCasesKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/cases', params, keyArgs] as const
}

export function useGetBioentityGeneIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdDiseasesKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/diseases', params, keyArgs] as const
}

export function useGetBioentityGeneIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdExpressionAnatomyKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/expression/anatomy', params, keyArgs] as const
}

export function useGetBioentityGeneIdExpressionAnatomy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdExpressionAnatomyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .gene(params)
          .expression.anatomy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdExpressionAnatomy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdExpressionAnatomyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['expression']['anatomy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .gene(params)
          .expression.anatomy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdFunctionKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['function']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/function', params, keyArgs] as const
}

export function useGetBioentityGeneIdFunction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['function']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdFunctionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).function.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdFunction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['function']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdFunctionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['function']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).function.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdGenotypesKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/genotypes', params, keyArgs] as const
}

export function useGetBioentityGeneIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdHomologsKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['homologs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/homologs', params, keyArgs] as const
}

export function useGetBioentityGeneIdHomologs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['homologs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdHomologsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).homologs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdHomologs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['homologs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdHomologsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['homologs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).homologs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdInteractionsKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['interactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/interactions', params, keyArgs] as const
}

export function useGetBioentityGeneIdInteractions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['interactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdInteractionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).interactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdInteractions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['interactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdInteractionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['interactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).interactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdModelsKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/models', params, keyArgs] as const
}

export function useGetBioentityGeneIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdOrthologDiseasesKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/ortholog/diseases', params, keyArgs] as const
}

export function useGetBioentityGeneIdOrthologDiseases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdOrthologDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .gene(params)
          .ortholog.diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdOrthologDiseases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdOrthologDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['diseases']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .gene(params)
          .ortholog.diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdOrthologPhenotypesKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<
    ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/ortholog/phenotypes', params, keyArgs] as const
}

export function useGetBioentityGeneIdOrthologPhenotypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdOrthologPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .gene(params)
          .ortholog.phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdOrthologPhenotypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdOrthologPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.bioentity.gene>['ortholog']['phenotypes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .gene(params)
          .ortholog.phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdPathwaysKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['pathways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/pathways', params, keyArgs] as const
}

export function useGetBioentityGeneIdPathways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['pathways']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdPathwaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).pathways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdPathways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['pathways']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdPathwaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).pathways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdPhenotypesKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/phenotypes', params, keyArgs] as const
}

export function useGetBioentityGeneIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdPublicationsKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/publications', params, keyArgs] as const
}

export function useGetBioentityGeneIdPublications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdPublications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGeneIdVariantsKey(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.gene>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/gene/{id}/variants', params, keyArgs] as const
}

export function useGetBioentityGeneIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGeneIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.gene>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.gene>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGeneIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.gene>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.gene(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGenotypeIdCasesKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/cases', params, keyArgs] as const
}

export function useGetBioentityGenotypeIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGenotypeIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGenotypeIdDiseasesKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/diseases', params, keyArgs] as const
}

export function useGetBioentityGenotypeIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGenotypeIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGenotypeIdGenesKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/genes', params, keyArgs] as const
}

export function useGetBioentityGenotypeIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGenotypeIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGenotypeIdGenotypesKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/genotypes', params, keyArgs] as const
}

export function useGetBioentityGenotypeIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGenotypeIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGenotypeIdModelsKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/models', params, keyArgs] as const
}

export function useGetBioentityGenotypeIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGenotypeIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGenotypeIdPhenotypesKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/phenotypes', params, keyArgs] as const
}

export function useGetBioentityGenotypeIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .genotype(params)
          .phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGenotypeIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .genotype(params)
          .phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGenotypeIdPublicationsKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/publications', params, keyArgs] as const
}

export function useGetBioentityGenotypeIdPublications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .genotype(params)
          .publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGenotypeIdPublications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .genotype(params)
          .publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGenotypeIdVariantsKey(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.genotype>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/genotype/{id}/variants', params, keyArgs] as const
}

export function useGetBioentityGenotypeIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGenotypeIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.genotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.genotype>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGenotypeIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.genotype>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.genotype(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityGotermIdGenesKey(
  params: Parameters<typeof client.bioentity.goterm>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.goterm>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/goterm/{id}/genes', params, keyArgs] as const
}

export function useGetBioentityGotermIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.goterm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.goterm>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGotermIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.goterm(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityGotermIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.goterm>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.goterm>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityGotermIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.goterm>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.goterm(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityModelIdCasesKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/cases', params, keyArgs] as const
}

export function useGetBioentityModelIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityModelIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityModelIdDiseasesKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/diseases', params, keyArgs] as const
}

export function useGetBioentityModelIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityModelIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityModelIdGenesKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/genes', params, keyArgs] as const
}

export function useGetBioentityModelIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityModelIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityModelIdGenotypesKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/genotypes', params, keyArgs] as const
}

export function useGetBioentityModelIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityModelIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityModelIdPhenotypesKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/phenotypes', params, keyArgs] as const
}

export function useGetBioentityModelIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityModelIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityModelIdPublicationsKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/publications', params, keyArgs] as const
}

export function useGetBioentityModelIdPublications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityModelIdPublications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityModelIdVariantsKey(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.model>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/model/{id}/variants', params, keyArgs] as const
}

export function useGetBioentityModelIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityModelIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.model>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityModelIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.model>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.model(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPathwayIdDiseasesKey(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/pathway/{id}/diseases', params, keyArgs] as const
}

export function useGetBioentityPathwayIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPathwayIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.pathway(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPathwayIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPathwayIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.pathway(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPathwayIdGenesKey(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/pathway/{id}/genes', params, keyArgs] as const
}

export function useGetBioentityPathwayIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPathwayIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.pathway(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPathwayIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPathwayIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.pathway(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPathwayIdPhenotypesKey(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/pathway/{id}/phenotypes', params, keyArgs] as const
}

export function useGetBioentityPathwayIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPathwayIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.pathway(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPathwayIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.pathway>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPathwayIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.pathway>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.pathway(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPhenotypeIdAnatomyKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/anatomy', params, keyArgs] as const
}

export function useGetBioentityPhenotypeIdAnatomy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdAnatomyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).anatomy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPhenotypeIdAnatomy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdAnatomyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['anatomy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).anatomy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPhenotypeIdCasesKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/cases', params, keyArgs] as const
}

export function useGetBioentityPhenotypeIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPhenotypeIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPhenotypeIdDiseasesKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/diseases', params, keyArgs] as const
}

export function useGetBioentityPhenotypeIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPhenotypeIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPhenotypeIdGeneTaxidIdsKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.phenotype>['gene']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bioentity',
    '/bioentity/phenotype/{id}/gene/{taxid}/ids',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetBioentityPhenotypeIdGeneTaxidIds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.phenotype>['gene']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdGeneTaxidIdsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .phenotype(params)
          .gene(params2)
          .ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPhenotypeIdGeneTaxidIds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  params2: Parameters<ReturnType<typeof client.bioentity.phenotype>['gene']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdGeneTaxidIdsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.bioentity.phenotype>['gene']>['ids']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .phenotype(params)
          .gene(params2)
          .ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPhenotypeIdGenesKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/genes', params, keyArgs] as const
}

export function useGetBioentityPhenotypeIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPhenotypeIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPhenotypeIdGenotypesKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/genotypes', params, keyArgs] as const
}

export function useGetBioentityPhenotypeIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .phenotype(params)
          .genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPhenotypeIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .phenotype(params)
          .genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPhenotypeIdPathwaysKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/pathways', params, keyArgs] as const
}

export function useGetBioentityPhenotypeIdPathways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdPathwaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).pathways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPhenotypeIdPathways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdPathwaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['pathways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).pathways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPhenotypeIdPublicationsKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/publications', params, keyArgs] as const
}

export function useGetBioentityPhenotypeIdPublications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .phenotype(params)
          .publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPhenotypeIdPublications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .phenotype(params)
          .publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPhenotypeIdVariantsKey(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/phenotype/{id}/variants', params, keyArgs] as const
}

export function useGetBioentityPhenotypeIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPhenotypeIdVariants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.phenotype>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPhenotypeIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.phenotype>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.phenotype(params).variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPublicationIdDiseasesKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/diseases', params, keyArgs] as const
}

export function useGetBioentityPublicationIdDiseases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .publication(params)
          .diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPublicationIdDiseases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .publication(params)
          .diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPublicationIdGenesKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/genes', params, keyArgs] as const
}

export function useGetBioentityPublicationIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.publication(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPublicationIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.publication(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPublicationIdGenotypesKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/genotypes', params, keyArgs] as const
}

export function useGetBioentityPublicationIdGenotypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .publication(params)
          .genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPublicationIdGenotypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .publication(params)
          .genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPublicationIdModelsKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/models', params, keyArgs] as const
}

export function useGetBioentityPublicationIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.publication(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPublicationIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.publication(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPublicationIdPhenotypesKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/phenotypes', params, keyArgs] as const
}

export function useGetBioentityPublicationIdPhenotypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .publication(params)
          .phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPublicationIdPhenotypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .publication(params)
          .phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityPublicationIdVariantsKey(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.publication>['variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/publication/{id}/variants', params, keyArgs] as const
}

export function useGetBioentityPublicationIdVariants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .publication(params)
          .variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityPublicationIdVariants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.publication>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.publication>['variants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityPublicationIdVariantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.publication>['variants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .publication(params)
          .variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitySubstanceIdParticipantInKey(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/substance/{id}/participant_in', params, keyArgs] as const
}

export function useGetBioentitySubstanceIdParticipantIn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitySubstanceIdParticipantInKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .substance(params)
          .participant_in.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitySubstanceIdParticipantIn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitySubstanceIdParticipantInKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['participant_in']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .substance(params)
          .participant_in.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitySubstanceIdRolesKey(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/substance/{id}/roles', params, keyArgs] as const
}

export function useGetBioentitySubstanceIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitySubstanceIdRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.substance(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitySubstanceIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitySubstanceIdRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.substance(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitySubstanceIdTreatsKey(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.substance>['treats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/substance/{id}/treats', params, keyArgs] as const
}

export function useGetBioentitySubstanceIdTreats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['treats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitySubstanceIdTreatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.substance(params).treats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitySubstanceIdTreats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.substance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.substance>['treats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitySubstanceIdTreatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.substance>['treats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.substance(params).treats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityVariantIdCasesKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['cases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/cases', params, keyArgs] as const
}

export function useGetBioentityVariantIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityVariantIdCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['cases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['cases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityVariantIdDiseasesKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['diseases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/diseases', params, keyArgs] as const
}

export function useGetBioentityVariantIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityVariantIdDiseases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['diseases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdDiseasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['diseases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).diseases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityVariantIdGenesKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['genes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/genes', params, keyArgs] as const
}

export function useGetBioentityVariantIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityVariantIdGenes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['genes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdGenesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).genes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityVariantIdGenotypesKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/genotypes', params, keyArgs] as const
}

export function useGetBioentityVariantIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityVariantIdGenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdGenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['genotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).genotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityVariantIdModelsKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/models', params, keyArgs] as const
}

export function useGetBioentityVariantIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityVariantIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityVariantIdPhenotypesKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/phenotypes', params, keyArgs] as const
}

export function useGetBioentityVariantIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityVariantIdPhenotypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdPhenotypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['phenotypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity.variant(params).phenotypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityVariantIdPublicationsKey(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: Parameters<ReturnType<typeof client.bioentity.variant>['publications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/variant/{id}/publications', params, keyArgs] as const
}

export function useGetBioentityVariantIdPublications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .variant(params)
          .publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityVariantIdPublications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity.variant>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity.variant>['publications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityVariantIdPublicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity.variant>['publications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity
          .variant(params)
          .publications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityIdKey(
  params: Parameters<typeof client.bioentity>[0],
  options?: Parameters<ReturnType<typeof client.bioentity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/{id}', params, keyArgs] as const
}

export function useGetBioentityId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bioentity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bioentity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityIdAssociationsKey(
  params: Parameters<typeof client.bioentity>[0],
  options?: Parameters<ReturnType<typeof client.bioentity>['associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/{id}/associations', params, keyArgs] as const
}

export function useGetBioentityIdAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity>['associations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityIdAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity(params).associations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityIdAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bioentity>['associations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityIdAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bioentity>['associations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity(params).associations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentityTypeIdKey(
  params: Parameters<typeof client.bioentity>[0],
  params2: Parameters<ReturnType<typeof client.bioentity>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.bioentity>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentity', '/bioentity/{type}/{id}', params, params2, keyArgs] as const
}

export function useGetBioentityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity>[0],
  params2: Parameters<ReturnType<typeof client.bioentity>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.bioentity>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityTypeIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentityTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bioentity>[0],
  params2: Parameters<ReturnType<typeof client.bioentity>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.bioentity>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentityTypeIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.bioentity>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentity(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitysetAssociationsKey(
  options?: Parameters<typeof client.bioentityset.associations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/associations', keyArgs] as const
}

export function useGetBioentitysetAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.associations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bioentityset.associations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetAssociationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.associations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitysetAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.associations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bioentityset.associations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetAssociationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.associations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.associations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitysetDescriptorCountsKey(
  options?: Parameters<typeof client.bioentityset.descriptor.counts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/descriptor/counts', keyArgs] as const
}

export function useGetBioentitysetDescriptorCounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bioentityset.descriptor.counts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetDescriptorCountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.descriptor.counts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitysetDescriptorCounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bioentityset.descriptor.counts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetDescriptorCountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.descriptor.counts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.descriptor.counts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitysetGraphKey(
  options?: Parameters<typeof client.bioentityset.graph.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/graph', keyArgs] as const
}

export function useGetBioentitysetGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.graph.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bioentityset.graph.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bioentityset.graph.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetGraphKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.bioentityset.graph.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.graph.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitysetGraph<
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.graph.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bioentityset.graph.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bioentityset.graph.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetGraphKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.bioentityset.graph.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.graph.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitysetHomologsIndexKey(
  options?: Parameters<typeof client.bioentityset.homologs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/homologs/', keyArgs] as const
}

export function useGetBioentitysetHomologsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.homologs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bioentityset.homologs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bioentityset.homologs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetHomologsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.homologs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.homologs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitysetHomologsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.bioentityset.homologs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bioentityset.homologs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bioentityset.homologs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetHomologsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.homologs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.homologs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitysetOverrepresentationKey(
  options?: Parameters<typeof client.bioentityset.overrepresentation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/overrepresentation', keyArgs] as const
}

export function useGetBioentitysetOverrepresentation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bioentityset.overrepresentation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetOverrepresentationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.overrepresentation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitysetOverrepresentation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bioentityset.overrepresentation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetOverrepresentationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.overrepresentation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.overrepresentation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitysetSlimmerAnatomyKey(
  options: Parameters<typeof client.bioentityset.slimmer.anatomy.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/slimmer/anatomy', keyArgs] as const
}

export function useGetBioentitysetSlimmerAnatomy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.bioentityset.slimmer.anatomy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetSlimmerAnatomyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.slimmer.anatomy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitysetSlimmerAnatomy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.bioentityset.slimmer.anatomy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetSlimmerAnatomyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.slimmer.anatomy.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.slimmer.anatomy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitysetSlimmerFunctionKey(
  options: Parameters<typeof client.bioentityset.slimmer.function.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/slimmer/function', keyArgs] as const
}

export function useGetBioentitysetSlimmerFunction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.bioentityset.slimmer.function.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetSlimmerFunctionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.slimmer.function.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitysetSlimmerFunction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.bioentityset.slimmer.function.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetSlimmerFunctionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.slimmer.function.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.slimmer.function.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBioentitysetSlimmerPhenotypeKey(
  options: Parameters<typeof client.bioentityset.slimmer.phenotype.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bioentityset', '/bioentityset/slimmer/phenotype', keyArgs] as const
}

export function useGetBioentitysetSlimmerPhenotype<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.bioentityset.slimmer.phenotype.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetSlimmerPhenotypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.slimmer.phenotype.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBioentitysetSlimmerPhenotype<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.bioentityset.slimmer.phenotype.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBioentitysetSlimmerPhenotypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.bioentityset.slimmer.phenotype.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bioentityset.slimmer.phenotype.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCamActivityKey(options?: Parameters<typeof client.cam.activity.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/activity', keyArgs] as const
}

export function useGetCamActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.activity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamActivityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCamActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.activity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamActivityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cam.activity.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCamInstanceIdKey(
  params: Parameters<typeof client.cam.instance>[0],
  options?: Parameters<ReturnType<typeof client.cam.instance>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/instance/{id}', params, keyArgs] as const
}

export function useGetCamInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cam.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cam.instance>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.instance(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCamInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cam.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cam.instance>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cam.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.instance(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCamInstancesKey() {
  return ['cam', '/cam/instances'] as const
}

export function useGetCamInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.instances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.instances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCamInstancesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCamInstances<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.instances.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.instances.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCamInstancesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cam.instances.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCamModelKey() {
  return ['cam', '/cam/model'] as const
}

export function useGetCamModel<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.model.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCamModelKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCamModel<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.model.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCamModelKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cam.model.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCamModelContributorsKey() {
  return ['cam', '/cam/model/contributors'] as const
}

export function useGetCamModelContributors<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.contributors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.model.contributors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.model.contributors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamModelContributorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.cam.model.contributors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model.contributors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCamModelContributors<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.contributors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.model.contributors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.model.contributors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamModelContributorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.cam.model.contributors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model.contributors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCamModelPropertiesKey(
  options?: Parameters<typeof client.cam.model.properties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/model/properties', keyArgs] as const
}

export function useGetCamModelProperties<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.properties.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.model.properties.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.model.properties.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamModelPropertiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cam.model.properties.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model.properties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCamModelProperties<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.properties.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.model.properties.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.model.properties.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamModelPropertiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cam.model.properties.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model.properties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCamModelPropertyValuesKey(
  options?: Parameters<typeof client.cam.model.property_values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/model/property_values', keyArgs] as const
}

export function useGetCamModelPropertyValues<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.property_values.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.model.property_values.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamModelPropertyValuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model.property_values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCamModelPropertyValues<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.property_values.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.model.property_values.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamModelPropertyValuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.cam.model.property_values.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model.property_values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCamModelQueryKey(options?: Parameters<typeof client.cam.model.query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/model/query', keyArgs] as const
}

export function useGetCamModelQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.query.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.model.query.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamModelQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCamModelQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.model.query.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.model.query.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamModelQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cam.model.query.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCamModelIdKey(params: Parameters<typeof client.cam.model>[0]) {
  return ['cam', '/cam/model/{id}', params] as const
}

export function useGetCamModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cam.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cam.model>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCamModelIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCamModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cam.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cam.model>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCamModelIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cam.model>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.model(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCamPhysicalInteractionKey(
  options?: Parameters<typeof client.cam.physical_interaction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cam', '/cam/physical_interaction', keyArgs] as const
}

export function useGetCamPhysicalInteraction<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.physical_interaction.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.physical_interaction.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamPhysicalInteractionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.physical_interaction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCamPhysicalInteraction<
  TError = Exclude<Awaited<ReturnType<typeof client.cam.physical_interaction.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cam.physical_interaction.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCamPhysicalInteractionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.cam.physical_interaction.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cam.physical_interaction.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEvidenceGraphIdKey(params: Parameters<typeof client.evidence.graph>[0]) {
  return ['evidence', '/evidence/graph/{id}', params] as const
}

export function useGetEvidenceGraphId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.evidence.graph>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.evidence.graph>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvidenceGraphIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.evidence.graph(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvidenceGraphId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.evidence.graph>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.evidence.graph>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvidenceGraphIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.evidence.graph(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEvidenceGraphIdTableKey(
  params: Parameters<typeof client.evidence.graph>[0],
  options?: Parameters<ReturnType<typeof client.evidence.graph>['table']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['evidence', '/evidence/graph/{id}/table', params, keyArgs] as const
}

export function useGetEvidenceGraphIdTable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.evidence.graph>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.evidence.graph>['table']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvidenceGraphIdTableKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.evidence.graph(params).table.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvidenceGraphIdTable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.evidence.graph>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.evidence.graph>['table']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvidenceGraphIdTableKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.evidence.graph>['table']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.evidence.graph(params).table.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenomeFeaturesWithinBuildReferenceBeginEndKey(
  params: Parameters<typeof client.genome.features.within>[0],
  params2: Parameters<ReturnType<typeof client.genome.features.within>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genome.features.within>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>[0],
) {
  return [
    'genome',
    '/genome/features/within/{build}/{reference}/{begin}/{end}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetGenomeFeaturesWithinBuildReferenceBeginEnd<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.genome.features.within>[0],
  params2: Parameters<ReturnType<typeof client.genome.features.within>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genome.features.within>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenomeFeaturesWithinBuildReferenceBeginEndKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genome.features
          .within(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenomeFeaturesWithinBuildReferenceBeginEnd<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.genome.features.within>[0],
  params2: Parameters<ReturnType<typeof client.genome.features.within>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.genome.features.within>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenomeFeaturesWithinBuildReferenceBeginEndKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.genome.features.within>>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genome.features
          .within(params)(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGraphEdgesFromIdKey(
  params: Parameters<typeof client.graph.edges.from>[0],
  options?: Parameters<ReturnType<typeof client.graph.edges.from>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['graph', '/graph/edges/from/{id}', params, keyArgs] as const
}

export function useGetGraphEdgesFromId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.graph.edges.from>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.graph.edges.from>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGraphEdgesFromIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.graph.edges.from(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGraphEdgesFromId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.graph.edges.from>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.graph.edges.from>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGraphEdgesFromIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.graph.edges.from>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.graph.edges.from(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGraphNodeIdKey(params: Parameters<typeof client.graph.node>[0]) {
  return ['graph', '/graph/node/{id}', params] as const
}

export function useGetGraphNodeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.graph.node>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.graph.node>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGraphNodeIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.graph.node(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGraphNodeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.graph.node>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.graph.node>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGraphNodeIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.graph.node>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.graph.node(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIdentifierMapperSourceTargetIndexKey(
  params: Parameters<typeof client.identifier.mapper>[0],
  params2: Parameters<ReturnType<typeof client.identifier.mapper>>[0],
) {
  return ['identifier', '/identifier/mapper/{source}/{target}/', params, params2] as const
}

export function useGetIdentifierMapperSourceTargetIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identifier.mapper>[0],
  params2: Parameters<ReturnType<typeof client.identifier.mapper>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentifierMapperSourceTargetIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identifier.mapper(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentifierMapperSourceTargetIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identifier.mapper>[0],
  params2: Parameters<ReturnType<typeof client.identifier.mapper>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentifierMapperSourceTargetIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.identifier.mapper>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identifier.mapper(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIdentifierPrefixesIndexKey() {
  return ['identifier', '/identifier/prefixes/'] as const
}

export function useGetIdentifierPrefixesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.identifier.prefixes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.identifier.prefixes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.identifier.prefixes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentifierPrefixesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.identifier.prefixes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identifier.prefixes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentifierPrefixesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.identifier.prefixes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.identifier.prefixes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.identifier.prefixes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentifierPrefixesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.identifier.prefixes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identifier.prefixes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIdentifierPrefixesContractUriKey(
  params: Parameters<typeof client.identifier.prefixes.contract>[0],
) {
  return ['identifier', '/identifier/prefixes/contract/{uri}', params] as const
}

export function useGetIdentifierPrefixesContractUri<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identifier.prefixes.contract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.identifier.prefixes.contract>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentifierPrefixesContractUriKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identifier.prefixes.contract(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentifierPrefixesContractUri<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identifier.prefixes.contract>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.identifier.prefixes.contract>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentifierPrefixesContractUriKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.contract>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identifier.prefixes.contract(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIdentifierPrefixesExpandIdKey(
  params: Parameters<typeof client.identifier.prefixes.expand>[0],
) {
  return ['identifier', '/identifier/prefixes/expand/{id}', params] as const
}

export function useGetIdentifierPrefixesExpandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identifier.prefixes.expand>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.identifier.prefixes.expand>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentifierPrefixesExpandIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identifier.prefixes.expand(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIdentifierPrefixesExpandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.identifier.prefixes.expand>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.identifier.prefixes.expand>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIdentifierPrefixesExpandIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.identifier.prefixes.expand>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.identifier.prefixes.expand(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndividualPedigreeIdKey(
  params: Parameters<typeof client.individual.pedigree>[0],
) {
  return ['individual', '/individual/pedigree/{id}', params] as const
}

export function useGetIndividualPedigreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individual.pedigree>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individual.pedigree>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualPedigreeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individual.pedigree(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualPedigreeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.individual.pedigree>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individual.pedigree>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndividualPedigreeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individual.pedigree>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individual.pedigree(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndividualIdKey(params: Parameters<typeof client.individual>[0]) {
  return ['individual', '/individual/{id}', params] as const
}

export function useGetIndividualId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.individual>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individual>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIndividualIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individual(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndividualId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.individual>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.individual>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIndividualIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.individual>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.individual(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMartCaseObjectCategoryTaxonKey(
  params: Parameters<typeof client.mart.case>[0],
  params2: Parameters<ReturnType<typeof client.mart.case>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.case>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mart', '/mart/case/{object_category}/{taxon}', params, params2, keyArgs] as const
}

export function useGetMartCaseObjectCategoryTaxon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.case>[0],
  params2: Parameters<ReturnType<typeof client.mart.case>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.case>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMartCaseObjectCategoryTaxonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mart.case(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMartCaseObjectCategoryTaxon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.case>[0],
  params2: Parameters<ReturnType<typeof client.mart.case>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.case>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMartCaseObjectCategoryTaxonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.case>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mart.case(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMartDiseaseObjectCategoryTaxonKey(
  params: Parameters<typeof client.mart.disease>[0],
  params2: Parameters<ReturnType<typeof client.mart.disease>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.disease>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mart', '/mart/disease/{object_category}/{taxon}', params, params2, keyArgs] as const
}

export function useGetMartDiseaseObjectCategoryTaxon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.disease>[0],
  params2: Parameters<ReturnType<typeof client.mart.disease>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.disease>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMartDiseaseObjectCategoryTaxonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mart.disease(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMartDiseaseObjectCategoryTaxon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.disease>[0],
  params2: Parameters<ReturnType<typeof client.mart.disease>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.disease>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMartDiseaseObjectCategoryTaxonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.disease>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mart.disease(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMartGeneObjectCategoryTaxonKey(
  params: Parameters<typeof client.mart.gene>[0],
  params2: Parameters<ReturnType<typeof client.mart.gene>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.mart.gene>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mart', '/mart/gene/{object_category}/{taxon}', params, params2, keyArgs] as const
}

export function useGetMartGeneObjectCategoryTaxon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.gene>[0],
  params2: Parameters<ReturnType<typeof client.mart.gene>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.gene>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMartGeneObjectCategoryTaxonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mart.gene(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMartGeneObjectCategoryTaxon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.gene>[0],
  params2: Parameters<ReturnType<typeof client.mart.gene>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.gene>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMartGeneObjectCategoryTaxonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.gene>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mart.gene(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMartOrthologTaxon1Taxon2Key(
  params: Parameters<typeof client.mart.ortholog>[0],
  params2: Parameters<ReturnType<typeof client.mart.ortholog>>[0],
) {
  return ['mart', '/mart/ortholog/{taxon1}/{taxon2}', params, params2] as const
}

export function useGetMartOrthologTaxon1Taxon2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.ortholog>[0],
  params2: Parameters<ReturnType<typeof client.mart.ortholog>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMartOrthologTaxon1Taxon2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mart.ortholog(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMartOrthologTaxon1Taxon2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.ortholog>[0],
  params2: Parameters<ReturnType<typeof client.mart.ortholog>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMartOrthologTaxon1Taxon2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.ortholog>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mart.ortholog(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMartParalogTaxon1Taxon2Key(
  params: Parameters<typeof client.mart.paralog>[0],
  params2: Parameters<ReturnType<typeof client.mart.paralog>>[0],
) {
  return ['mart', '/mart/paralog/{taxon1}/{taxon2}', params, params2] as const
}

export function useGetMartParalogTaxon1Taxon2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.paralog>[0],
  params2: Parameters<ReturnType<typeof client.mart.paralog>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMartParalogTaxon1Taxon2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mart.paralog(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMartParalogTaxon1Taxon2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mart.paralog>[0],
  params2: Parameters<ReturnType<typeof client.mart.paralog>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMartParalogTaxon1Taxon2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mart.paralog>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mart.paralog(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetadataDatasetsKey() {
  return ['metadata', '/metadata/datasets'] as const
}

export function useGetMetadataDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metadata.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetadataDatasetsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metadata.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metadata.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetadataDatasetsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metadata.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMmeDiseaseKey() {
  return ['mme', '/mme/disease', 'POST'] as const
}

export function usePostMmeDisease<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.disease.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mme.disease.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mme.disease.post>[0]
      options?: Parameters<typeof client.mme.disease.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMmeDiseaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mme.disease.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mme.disease.post>[0]
        options?: Parameters<typeof client.mme.disease.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mme.disease.post>[0]
            options?: Parameters<typeof client.mme.disease.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mme.disease.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMmeFlyKey() {
  return ['mme', '/mme/fly', 'POST'] as const
}

export function usePostMmeFly<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.fly.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mme.fly.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mme.fly.post>[0]
      options?: Parameters<typeof client.mme.fly.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMmeFlyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mme.fly.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mme.fly.post>[0]
        options?: Parameters<typeof client.mme.fly.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mme.fly.post>[0]
            options?: Parameters<typeof client.mme.fly.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mme.fly.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMmeMouseKey() {
  return ['mme', '/mme/mouse', 'POST'] as const
}

export function usePostMmeMouse<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.mouse.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mme.mouse.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mme.mouse.post>[0]
      options?: Parameters<typeof client.mme.mouse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMmeMouseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mme.mouse.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mme.mouse.post>[0]
        options?: Parameters<typeof client.mme.mouse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mme.mouse.post>[0]
            options?: Parameters<typeof client.mme.mouse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mme.mouse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMmeNematodeKey() {
  return ['mme', '/mme/nematode', 'POST'] as const
}

export function usePostMmeNematode<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.nematode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mme.nematode.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mme.nematode.post>[0]
      options?: Parameters<typeof client.mme.nematode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMmeNematodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mme.nematode.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mme.nematode.post>[0]
        options?: Parameters<typeof client.mme.nematode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mme.nematode.post>[0]
            options?: Parameters<typeof client.mme.nematode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mme.nematode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMmeZebrafishKey() {
  return ['mme', '/mme/zebrafish', 'POST'] as const
}

export function usePostMmeZebrafish<
  TError = Exclude<Awaited<ReturnType<typeof client.mme.zebrafish.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mme.zebrafish.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mme.zebrafish.post>[0]
      options?: Parameters<typeof client.mme.zebrafish.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMmeZebrafishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mme.zebrafish.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mme.zebrafish.post>[0]
        options?: Parameters<typeof client.mme.zebrafish.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mme.zebrafish.post>[0]
            options?: Parameters<typeof client.mme.zebrafish.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mme.zebrafish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNlpAnnotateIndexKey(options?: Parameters<typeof client.nlp.annotate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nlp', '/nlp/annotate/', keyArgs] as const
}

export function useGetNlpAnnotateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.nlp.annotate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNlpAnnotateIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.nlp.annotate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNlpAnnotateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.nlp.annotate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNlpAnnotateIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.nlp.annotate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.nlp.annotate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNlpAnnotateIndexKey() {
  return ['nlp', '/nlp/annotate/', 'POST'] as const
}

export function usePostNlpAnnotateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.nlp.annotate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.nlp.annotate.post>[0]
      options?: Parameters<typeof client.nlp.annotate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNlpAnnotateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.nlp.annotate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.nlp.annotate.post>[0]
        options?: Parameters<typeof client.nlp.annotate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.nlp.annotate.post>[0]
            options?: Parameters<typeof client.nlp.annotate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.nlp.annotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNlpAnnotateEntitiesKey(
  options?: Parameters<typeof client.nlp.annotate.entities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nlp', '/nlp/annotate/entities', keyArgs] as const
}

export function useGetNlpAnnotateEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.nlp.annotate.entities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNlpAnnotateEntitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.nlp.annotate.entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNlpAnnotateEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.nlp.annotate.entities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNlpAnnotateEntitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.nlp.annotate.entities.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.nlp.annotate.entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNlpAnnotateEntitiesKey() {
  return ['nlp', '/nlp/annotate/entities', 'POST'] as const
}

export function usePostNlpAnnotateEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.nlp.annotate.entities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.nlp.annotate.entities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.nlp.annotate.entities.post>[0]
      options?: Parameters<typeof client.nlp.annotate.entities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNlpAnnotateEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.nlp.annotate.entities.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.nlp.annotate.entities.post>[0]
        options?: Parameters<typeof client.nlp.annotate.entities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.nlp.annotate.entities.post>[0]
            options?: Parameters<typeof client.nlp.annotate.entities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.nlp.annotate.entities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOntolIdentifierIndexKey(
  options: Parameters<typeof client.ontol.identifier.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontol', '/ontol/identifier/', keyArgs] as const
}

export function useGetOntolIdentifierIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.identifier.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ontol.identifier.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntolIdentifierIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontol.identifier.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntolIdentifierIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.identifier.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ontol.identifier.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntolIdentifierIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ontol.identifier.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontol.identifier.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOntolIdentifierIndexKey() {
  return ['ontol', '/ontol/identifier/', 'POST'] as const
}

export function usePostOntolIdentifierIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.identifier.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ontol.identifier.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.ontol.identifier.post>[0]
      options: Parameters<typeof client.ontol.identifier.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOntolIdentifierIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ontol.identifier.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.ontol.identifier.post>[0]
        options: Parameters<typeof client.ontol.identifier.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.ontol.identifier.post>[0]
            options: Parameters<typeof client.ontol.identifier.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ontol.identifier.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonKey(
  params: Parameters<typeof client.ontol.information_content>[0],
  params2: Parameters<ReturnType<typeof client.ontol.information_content>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ontol.information_content>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ontol',
    '/ontol/information_content/{subject_category}/{object_category}/{subject_taxon}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontol.information_content>[0],
  params2: Parameters<ReturnType<typeof client.ontol.information_content>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ontol.information_content>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontol
          .information_content(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontol.information_content>[0],
  params2: Parameters<ReturnType<typeof client.ontol.information_content>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ontol.information_content>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntolInformationContentSubjectCategoryObjectCategorySubjectTaxonKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.ontol.information_content>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontol
          .information_content(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOntolLabelerIndexKey(
  options: Parameters<typeof client.ontol.labeler.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontol', '/ontol/labeler/', keyArgs] as const
}

export function useGetOntolLabelerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.labeler.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ontol.labeler.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntolLabelerIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontol.labeler.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntolLabelerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ontol.labeler.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.ontol.labeler.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntolLabelerIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ontol.labeler.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontol.labeler.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOntolSubgraphOntologyNodeKey(
  params: Parameters<typeof client.ontol.subgraph>[0],
  params2: Parameters<ReturnType<typeof client.ontol.subgraph>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontol', '/ontol/subgraph/{ontology}/{node}', params, params2, keyArgs] as const
}

export function useGetOntolSubgraphOntologyNode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontol.subgraph>[0],
  params2: Parameters<ReturnType<typeof client.ontol.subgraph>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntolSubgraphOntologyNodeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontol.subgraph(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntolSubgraphOntologyNode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontol.subgraph>[0],
  params2: Parameters<ReturnType<typeof client.ontol.subgraph>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntolSubgraphOntologyNodeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontol.subgraph(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOntolSubgraphOntologyNodeKey() {
  return ['ontol', '/ontol/subgraph/{ontology}/{node}', 'POST'] as const
}

export function usePostOntolSubgraphOntologyNode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontol.subgraph>[0],
  params2: Parameters<ReturnType<typeof client.ontol.subgraph>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOntolSubgraphOntologyNodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.ontol.subgraph>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ontol
          .subgraph(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOntologySharedSubjectObjectKey(
  params: Parameters<typeof client.ontology.shared>[0],
  params2: Parameters<ReturnType<typeof client.ontology.shared>>[0],
) {
  return ['ontology', '/ontology/shared/{subject}/{object}', params, params2] as const
}

export function useGetOntologySharedSubjectObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.shared>[0],
  params2: Parameters<ReturnType<typeof client.ontology.shared>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologySharedSubjectObjectKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.shared(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntologySharedSubjectObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.shared>[0],
  params2: Parameters<ReturnType<typeof client.ontology.shared>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologySharedSubjectObjectKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.ontology.shared>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.shared(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOntologySubsetIdKey(params: Parameters<typeof client.ontology.subset>[0]) {
  return ['ontology', '/ontology/subset/{id}', params] as const
}

export function useGetOntologySubsetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.subset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.subset>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologySubsetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.subset(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntologySubsetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.subset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.subset>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologySubsetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.subset>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.subset(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOntologyTermIdKey(params: Parameters<typeof client.ontology.term>[0]) {
  return ['ontology', '/ontology/term/{id}', params] as const
}

export function useGetOntologyTermId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntologyTermId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.term>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOntologyTermIdGraphKey(
  params: Parameters<typeof client.ontology.term>[0],
  options?: Parameters<ReturnType<typeof client.ontology.term>['graph']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontology', '/ontology/term/{id}/graph', params, keyArgs] as const
}

export function useGetOntologyTermIdGraph<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.term>['graph']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermIdGraphKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params).graph.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntologyTermIdGraph<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.term>['graph']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermIdGraphKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['graph']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params).graph.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOntologyTermIdSubgraphKey(
  params: Parameters<typeof client.ontology.term>[0],
  options?: Parameters<ReturnType<typeof client.ontology.term>['subgraph']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ontology', '/ontology/term/{id}/subgraph', params, keyArgs] as const
}

export function useGetOntologyTermIdSubgraph<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.term>['subgraph']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermIdSubgraphKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params).subgraph.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntologyTermIdSubgraph<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.term>['subgraph']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermIdSubgraphKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subgraph']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params).subgraph.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOntologyTermIdSubsetsKey(params: Parameters<typeof client.ontology.term>[0]) {
  return ['ontology', '/ontology/term/{id}/subsets', params] as const
}

export function useGetOntologyTermIdSubsets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.term>['subsets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermIdSubsetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params).subsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOntologyTermIdSubsets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ontology.term>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ontology.term>['subsets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOntologyTermIdSubsetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ontology.term>['subsets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ontology.term(params).subsets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOwlOntologyDlqueryQueryKey(
  params: Parameters<typeof client.owl.ontology.dlquery>[0],
) {
  return ['owl', '/owl/ontology/dlquery/{query}', params] as const
}

export function useGetOwlOntologyDlqueryQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owl.ontology.dlquery>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.owl.ontology.dlquery>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwlOntologyDlqueryQueryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.owl.ontology.dlquery(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOwlOntologyDlqueryQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owl.ontology.dlquery>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.owl.ontology.dlquery>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwlOntologyDlqueryQueryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.owl.ontology.dlquery>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.owl.ontology.dlquery(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOwlOntologySparqlQueryKey(
  params: Parameters<typeof client.owl.ontology.sparql>[0],
) {
  return ['owl', '/owl/ontology/sparql/{query}', params] as const
}

export function useGetOwlOntologySparqlQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owl.ontology.sparql>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.owl.ontology.sparql>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwlOntologySparqlQueryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.owl.ontology.sparql(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOwlOntologySparqlQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.owl.ontology.sparql>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.owl.ontology.sparql>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOwlOntologySparqlQueryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.owl.ontology.sparql>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.owl.ontology.sparql(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPairSimJaccardId1Id2Key(
  params: Parameters<typeof client.pair.sim.jaccard>[0],
  params2: Parameters<ReturnType<typeof client.pair.sim.jaccard>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pair', '/pair/sim/jaccard/{id1}/{id2}', params, params2, keyArgs] as const
}

export function useGetPairSimJaccardId1Id2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pair.sim.jaccard>[0],
  params2: Parameters<ReturnType<typeof client.pair.sim.jaccard>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPairSimJaccardId1Id2Key(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pair.sim.jaccard(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPairSimJaccardId1Id2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pair.sim.jaccard>[0],
  params2: Parameters<ReturnType<typeof client.pair.sim.jaccard>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPairSimJaccardId1Id2Key(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.pair.sim.jaccard>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pair.sim.jaccard(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRelationUsageIndexKey(
  options?: Parameters<typeof client.relation.usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation', '/relation/usage/', keyArgs] as const
}

export function useGetRelationUsageIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.relation.usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.relation.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRelationUsageIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.relation.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRelationUsageIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.relation.usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.relation.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRelationUsageIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.relation.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.relation.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRelationUsageBetweenSubjectCategoryObjectCategoryKey(
  params: Parameters<typeof client.relation.usage.between>[0],
  params2: Parameters<ReturnType<typeof client.relation.usage.between>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'relation',
    '/relation/usage/between/{subject_category}/{object_category}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetRelationUsageBetweenSubjectCategoryObjectCategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.relation.usage.between>[0],
  params2: Parameters<ReturnType<typeof client.relation.usage.between>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRelationUsageBetweenSubjectCategoryObjectCategoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.relation.usage
          .between(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRelationUsageBetweenSubjectCategoryObjectCategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.relation.usage.between>[0],
  params2: Parameters<ReturnType<typeof client.relation.usage.between>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRelationUsageBetweenSubjectCategoryObjectCategoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.relation.usage.between>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.relation.usage
          .between(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRelationUsagePivotKey(
  options?: Parameters<typeof client.relation.usage.pivot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation', '/relation/usage/pivot', keyArgs] as const
}

export function useGetRelationUsagePivot<
  TError = Exclude<Awaited<ReturnType<typeof client.relation.usage.pivot.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.relation.usage.pivot.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.relation.usage.pivot.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRelationUsagePivotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.relation.usage.pivot.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.relation.usage.pivot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRelationUsagePivot<
  TError = Exclude<Awaited<ReturnType<typeof client.relation.usage.pivot.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.relation.usage.pivot.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.relation.usage.pivot.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRelationUsagePivotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.relation.usage.pivot.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.relation.usage.pivot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRelationUsagePivotLabelKey(
  options?: Parameters<typeof client.relation.usage.pivot.label.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['relation', '/relation/usage/pivot/label', keyArgs] as const
}

export function useGetRelationUsagePivotLabel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.relation.usage.pivot.label.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRelationUsagePivotLabelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.relation.usage.pivot.label.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRelationUsagePivotLabel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.relation.usage.pivot.label.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRelationUsagePivotLabelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.relation.usage.pivot.label.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.relation.usage.pivot.label.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchEntityAutocompleteTermKey(
  params: Parameters<typeof client.search.entity.autocomplete>[0],
  options?: Parameters<ReturnType<typeof client.search.entity.autocomplete>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/entity/autocomplete/{term}', params, keyArgs] as const
}

export function useGetSearchEntityAutocompleteTerm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.entity.autocomplete>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.search.entity.autocomplete>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchEntityAutocompleteTermKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.entity.autocomplete(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchEntityAutocompleteTerm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.entity.autocomplete>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.search.entity.autocomplete>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchEntityAutocompleteTermKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.entity.autocomplete>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.entity.autocomplete(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchEntityHpoPlTermKey(
  params: Parameters<(typeof client.search.entity)['hpo-pl']>[0],
  options?: Parameters<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/entity/hpo-pl/{term}', params, keyArgs] as const
}

export function useGetSearchEntityHpoPlTerm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.search.entity)['hpo-pl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchEntityHpoPlTermKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.entity['hpo-pl'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchEntityHpoPlTerm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.search.entity)['hpo-pl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchEntityHpoPlTermKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.search.entity)['hpo-pl']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.entity['hpo-pl'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchEntityTermKey(
  params: Parameters<typeof client.search.entity>[0],
  options?: Parameters<ReturnType<typeof client.search.entity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/entity/{term}', params, keyArgs] as const
}

export function useGetSearchEntityTerm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.entity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.search.entity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchEntityTermKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.entity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchEntityTerm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search.entity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.search.entity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchEntityTermKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search.entity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search.entity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSimCompareKey(options?: Parameters<typeof client.sim.compare.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim', '/sim/compare', keyArgs] as const
}

export function useGetSimCompare<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.compare.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim.compare.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCompareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim.compare.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimCompare<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.compare.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim.compare.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimCompareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sim.compare.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim.compare.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSimCompareKey() {
  return ['sim', '/sim/compare', 'POST'] as const
}

export function usePostSimCompare<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.compare.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim.compare.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sim.compare.post>[0]
      options?: Parameters<typeof client.sim.compare.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimCompareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sim.compare.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sim.compare.post>[0]
        options?: Parameters<typeof client.sim.compare.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sim.compare.post>[0]
            options?: Parameters<typeof client.sim.compare.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sim.compare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSimScoreKey(options?: Parameters<typeof client.sim.score.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim', '/sim/score', keyArgs] as const
}

export function useGetSimScore<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.score.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim.score.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimScoreKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim.score.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimScore<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.score.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim.score.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimScoreKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sim.score.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim.score.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSimScoreKey() {
  return ['sim', '/sim/score', 'POST'] as const
}

export function usePostSimScore<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.score.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim.score.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sim.score.post>[0]
      options?: Parameters<typeof client.sim.score.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimScoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sim.score.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sim.score.post>[0]
        options?: Parameters<typeof client.sim.score.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sim.score.post>[0]
            options?: Parameters<typeof client.sim.score.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sim.score.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSimSearchKey(options?: Parameters<typeof client.sim.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sim', '/sim/search', keyArgs] as const
}

export function useGetSimSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSimSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.sim.search.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sim.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSimSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sim.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sim.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVariationSetIndexKey(
  options?: Parameters<typeof client.variation.set.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['variation', '/variation/set/', keyArgs] as const
}

export function useGetVariationSetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.variation.set.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.variation.set.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariationSetIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variation.set.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVariationSetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.variation.set.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.variation.set.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariationSetIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.variation.set.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variation.set.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVariationSetIndexKey() {
  return ['variation', '/variation/set/', 'POST'] as const
}

export function usePostVariationSetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.variation.set.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.variation.set.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.variation.set.post>[0]
      options?: Parameters<typeof client.variation.set.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVariationSetIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.variation.set.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.variation.set.post>[0]
        options?: Parameters<typeof client.variation.set.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.variation.set.post>[0]
            options?: Parameters<typeof client.variation.set.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.variation.set.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVariationSetAnalyzeIdKey(
  params: Parameters<typeof client.variation.set.analyze>[0],
) {
  return ['variation', '/variation/set/analyze/{id}', params] as const
}

export function useGetVariationSetAnalyzeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set.analyze>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.variation.set.analyze>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariationSetAnalyzeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variation.set.analyze(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVariationSetAnalyzeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set.analyze>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.variation.set.analyze>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariationSetAnalyzeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set.analyze>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variation.set.analyze(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVariationSetArchiveYearMonthDayKey(
  params: Parameters<typeof client.variation.set.archive>[0],
  params2: Parameters<ReturnType<typeof client.variation.set.archive>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.variation.set.archive>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'variation',
    '/variation/set/archive/{year}/{month}/{day}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetVariationSetArchiveYearMonthDay<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set.archive>[0],
  params2: Parameters<ReturnType<typeof client.variation.set.archive>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.variation.set.archive>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariationSetArchiveYearMonthDayKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variation.set
          .archive(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVariationSetArchiveYearMonthDay<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set.archive>[0],
  params2: Parameters<ReturnType<typeof client.variation.set.archive>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.variation.set.archive>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariationSetArchiveYearMonthDayKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.variation.set.archive>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variation.set
          .archive(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVariationSetIdKey(params: Parameters<typeof client.variation.set>[0]) {
  return ['variation', '/variation/set/{id}', params] as const
}

export function useGetVariationSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.variation.set>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariationSetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variation.set(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVariationSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.variation.set>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVariationSetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.variation.set(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVariationSetIdKey() {
  return ['variation', '/variation/set/{id}', 'PUT'] as const
}

export function usePutVariationSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.variation.set>['put']>[0]
        options?: Parameters<ReturnType<typeof client.variation.set>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVariationSetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.variation.set>['put']>[0]
        options?: Parameters<ReturnType<typeof client.variation.set>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.variation.set>['put']>[0]
            options?: Parameters<ReturnType<typeof client.variation.set>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.variation.set(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVariationSetIdKey() {
  return ['variation', '/variation/set/{id}', 'DELETE'] as const
}

export function useDeleteVariationSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variation.set>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variation.set>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.variation.set>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.variation.set>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVariationSetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.variation.set>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.variation.set>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.variation.set>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.variation.set>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.variation.set>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.variation.set(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
