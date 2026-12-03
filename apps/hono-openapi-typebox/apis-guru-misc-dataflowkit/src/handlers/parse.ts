import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ParserequestSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const parseHandler = new Hono().post(
  '/parse',
  describeRoute({
    deprecated: false,
    description:
      'Dataflow kit uses CSS selectors to find HTML elements in web pages for later data extraction.\n\nOpen [visual point-and-click toolkit](https://dataflowkit.com/dfk) and click desired elements on a page to specify extracting data. \n\n\n Then you can send generated payload to `/parse` endpoint. We crawl web pages and extract data like text, links, or images for you following the specified rules. \n\n\nExtracted data is returned in CSV, MS Excel, JSON, JSON(Lines) or XML format.\n',
    operationId: 'parse',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [
              {
                Name_href: 'https://test.dataflowkit.com/persons/1',
                Name_text: 'Ethan Aguirre',
                Number_text: '1',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-1.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/2',
                Name_text: 'Melodie Holder',
                Number_text: '2',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-2.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/3',
                Name_text: 'Meghan Reyes',
                Number_text: '3',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-3.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/4',
                Name_text: 'Lane Vinson',
                Number_text: '4',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-4.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/5',
                Name_text: 'Philip Tillman',
                Number_text: '5',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-5.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/6',
                Name_text: 'Theodore Mcclain',
                Number_text: '6',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-6.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/7',
                Name_text: 'Neville Kane',
                Number_text: '7',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-7.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/8',
                Name_text: 'Lila Vazquez',
                Number_text: '8',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-8.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/9',
                Name_text: 'Ulysses Peters',
                Number_text: '9',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-9.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/10',
                Name_text: 'Camden Young',
                Number_text: '10',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-10.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/11',
                Name_text: 'Solomon Petty',
                Number_text: '11',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-11.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/12',
                Name_text: 'Ahmed Robbins',
                Number_text: '12',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-12.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/13',
                Name_text: 'William Olsen',
                Number_text: '13',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-13.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/14',
                Name_text: 'Ahmed Vaughan',
                Number_text: '14',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-14.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/15',
                Name_text: 'Howard Kemp',
                Number_text: '15',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-15.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/16',
                Name_text: 'Channing Flores',
                Number_text: '16',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-16.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/17',
                Name_text: 'Brandon Bauer',
                Number_text: '17',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-17.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/18',
                Name_text: 'Colt Morrow',
                Number_text: '18',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-18.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/19',
                Name_text: 'Kaye Garner',
                Number_text: '19',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-19.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/20',
                Name_text: 'Clayton Justice',
                Number_text: '20',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-20.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/21',
                Name_text: 'Hiroko Mills',
                Number_text: '21',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-21.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/22',
                Name_text: 'Melvin Lloyd',
                Number_text: '22',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-22.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/23',
                Name_text: 'Marshall Mayo',
                Number_text: '23',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-23.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/24',
                Name_text: 'Rae Casey',
                Number_text: '24',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-24.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/25',
                Name_text: 'Astra Snyder',
                Number_text: '25',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-25.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/26',
                Name_text: 'Simon Mckinney',
                Number_text: '26',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-26.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/27',
                Name_text: 'Graiden Riggs',
                Number_text: '27',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-27.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/28',
                Name_text: 'Jaden Stewart',
                Number_text: '28',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-28.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/29',
                Name_text: 'Christian Galloway',
                Number_text: '29',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-29.svg',
              },
              {
                Name_href: 'https://test.dataflowkit.com/persons/30',
                Name_text: 'Signe Sykes',
                Number_text: '30',
                Picture_alt: '',
                Picture_src: 'https://test.dataflowkit.com/static/img/avataaars-30.svg',
              },
            ],
            schema: resolver(toStandardSchemaV1(Type.Object({}))),
          },
        },
        description:
          'Returns data in the one of the follwing formats - JSON, JSON Lines, CSV, MS Excel, XML',
      },
      '400': {
        content: {
          'text/plain; charset=utf-8': {
            examples: {
              invalidURL: { summary: 'Invalid request URL', value: 'Invalid request URL' },
              noFields: { summary: 'No fields to scrape', value: 'No fields to scrape' },
            },
          },
        },
        description: 'Bad Request. Invalid payload specified.',
      },
      '401': {
        content: {
          'text/plain; charset=utf-8': {
            examples: {
              No_api: { summary: 'No API Key provided', value: 'No API Key provided' },
              invalid: { summary: 'Invalid API key', value: 'Invalid API key' },
            },
          },
        },
        description: 'Unauthorized. `api_key` parameter is missed or incorrect',
      },
      '500': {
        content: {
          'text/plain; charset=utf-8': {
            examples: {
              fetchFailed: { summary: 'Process fetch failed.', value: 'Process fetch failed.' },
              singleProcessFailed: {
                summary: 'Create single process failed',
                value: 'Create single process failed',
              },
            },
          },
        },
        description:
          "Internal Server Error is a very general HTTP status code that means something has gone wrong on the web site's server.",
      },
    },
    summary: 'Extract structured data from web pages',
    tags: ['parse'],
  }),
  validator('json', toStandardSchemaV1(ParserequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
